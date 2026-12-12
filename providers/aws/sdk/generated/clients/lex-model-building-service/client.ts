import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  BadRequestException as Schemas_BadRequestException,
  ConflictException as Schemas_ConflictException,
  CreateBotVersionRequest as Schemas_CreateBotVersionRequest,
  CreateBotVersionResponseContent as Schemas_CreateBotVersionResponseContent,
  CreateIntentVersionRequest as Schemas_CreateIntentVersionRequest,
  CreateIntentVersionResponseContent as Schemas_CreateIntentVersionResponseContent,
  CreateSlotTypeVersionRequest as Schemas_CreateSlotTypeVersionRequest,
  CreateSlotTypeVersionResponseContent as Schemas_CreateSlotTypeVersionResponseContent,
  DeleteBotAliasRequest as Schemas_DeleteBotAliasRequest,
  DeleteBotChannelAssociationRequest as Schemas_DeleteBotChannelAssociationRequest,
  DeleteBotRequest as Schemas_DeleteBotRequest,
  DeleteBotVersionRequest as Schemas_DeleteBotVersionRequest,
  DeleteIntentRequest as Schemas_DeleteIntentRequest,
  DeleteIntentVersionRequest as Schemas_DeleteIntentVersionRequest,
  DeleteSlotTypeRequest as Schemas_DeleteSlotTypeRequest,
  DeleteSlotTypeVersionRequest as Schemas_DeleteSlotTypeVersionRequest,
  DeleteUtterancesRequest as Schemas_DeleteUtterancesRequest,
  GetBotAliasesRequest as Schemas_GetBotAliasesRequest,
  GetBotAliasesResponseContent as Schemas_GetBotAliasesResponseContent,
  GetBotAliasRequest as Schemas_GetBotAliasRequest,
  GetBotAliasResponseContent as Schemas_GetBotAliasResponseContent,
  GetBotChannelAssociationRequest as Schemas_GetBotChannelAssociationRequest,
  GetBotChannelAssociationResponseContent as Schemas_GetBotChannelAssociationResponseContent,
  GetBotChannelAssociationsRequest as Schemas_GetBotChannelAssociationsRequest,
  GetBotChannelAssociationsResponseContent as Schemas_GetBotChannelAssociationsResponseContent,
  GetBotRequest as Schemas_GetBotRequest,
  GetBotResponseContent as Schemas_GetBotResponseContent,
  GetBotsRequest as Schemas_GetBotsRequest,
  GetBotsResponseContent as Schemas_GetBotsResponseContent,
  GetBotVersionsRequest as Schemas_GetBotVersionsRequest,
  GetBotVersionsResponseContent as Schemas_GetBotVersionsResponseContent,
  GetBuiltinIntentRequest as Schemas_GetBuiltinIntentRequest,
  GetBuiltinIntentResponseContent as Schemas_GetBuiltinIntentResponseContent,
  GetBuiltinIntentsRequest as Schemas_GetBuiltinIntentsRequest,
  GetBuiltinIntentsResponseContent as Schemas_GetBuiltinIntentsResponseContent,
  GetBuiltinSlotTypesRequest as Schemas_GetBuiltinSlotTypesRequest,
  GetBuiltinSlotTypesResponseContent as Schemas_GetBuiltinSlotTypesResponseContent,
  GetExportRequest as Schemas_GetExportRequest,
  GetExportResponseContent as Schemas_GetExportResponseContent,
  GetImportRequest as Schemas_GetImportRequest,
  GetImportResponseContent as Schemas_GetImportResponseContent,
  GetIntentRequest as Schemas_GetIntentRequest,
  GetIntentResponseContent as Schemas_GetIntentResponseContent,
  GetIntentsRequest as Schemas_GetIntentsRequest,
  GetIntentsResponseContent as Schemas_GetIntentsResponseContent,
  GetIntentVersionsRequest as Schemas_GetIntentVersionsRequest,
  GetIntentVersionsResponseContent as Schemas_GetIntentVersionsResponseContent,
  GetMigrationRequest as Schemas_GetMigrationRequest,
  GetMigrationResponseContent as Schemas_GetMigrationResponseContent,
  GetMigrationsRequest as Schemas_GetMigrationsRequest,
  GetMigrationsResponseContent as Schemas_GetMigrationsResponseContent,
  GetSlotTypeRequest as Schemas_GetSlotTypeRequest,
  GetSlotTypeResponseContent as Schemas_GetSlotTypeResponseContent,
  GetSlotTypesRequest as Schemas_GetSlotTypesRequest,
  GetSlotTypesResponseContent as Schemas_GetSlotTypesResponseContent,
  GetSlotTypeVersionsRequest as Schemas_GetSlotTypeVersionsRequest,
  GetSlotTypeVersionsResponseContent as Schemas_GetSlotTypeVersionsResponseContent,
  GetUtterancesViewRequest as Schemas_GetUtterancesViewRequest,
  GetUtterancesViewResponseContent as Schemas_GetUtterancesViewResponseContent,
  InternalFailureException as Schemas_InternalFailureException,
  LimitExceededException as Schemas_LimitExceededException,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  NotFoundException as Schemas_NotFoundException,
  PreconditionFailedException as Schemas_PreconditionFailedException,
  PutBotAliasRequest as Schemas_PutBotAliasRequest,
  PutBotAliasResponseContent as Schemas_PutBotAliasResponseContent,
  PutBotRequest as Schemas_PutBotRequest,
  PutBotResponseContent as Schemas_PutBotResponseContent,
  PutIntentRequest as Schemas_PutIntentRequest,
  PutIntentResponseContent as Schemas_PutIntentResponseContent,
  PutSlotTypeRequest as Schemas_PutSlotTypeRequest,
  PutSlotTypeResponseContent as Schemas_PutSlotTypeResponseContent,
  ResourceInUseException as Schemas_ResourceInUseException,
  StartImportRequest as Schemas_StartImportRequest,
  StartImportResponseContent as Schemas_StartImportResponseContent,
  StartMigrationRequest as Schemas_StartMigrationRequest,
  StartMigrationResponseContent as Schemas_StartMigrationResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  UntagResourceRequest as Schemas_UntagResourceRequest,
} from "./schemas.js";

export const lexModelBuildingServiceService: AwsServiceDefinition = {
  service:
    "com.amazonaws.lexmodelbuildingservice#AWSDeepSenseModelBuildingService",
  version: "2017-04-19",
  protocol: "restJson1",
  signingName: "lex",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://models.lex.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://models.lex.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://models.lex.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://models.lex.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://models.lex.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://models.lex.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://models-fips.lex.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://models.lex-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://models.lex-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://models.lex-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://models.lex-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://models.lex-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://models.lex.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://models.lex.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://models.lex.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://models.lex.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://models.lex.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://models.lex.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://models.lex-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://models.lex-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://models.lex-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://models.lex-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://models.lex-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://models.lex-fips.{region}.api.amazonwebservices.eu",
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

const lexModelBuildingServiceErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const lexModelBuildingServiceErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const lexModelBuildingServiceErrorInternalFailureException = {
  name: "InternalFailureException",
  retryable: null,
  schema: Schemas_InternalFailureException,
};

const lexModelBuildingServiceErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const lexModelBuildingServiceErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const lexModelBuildingServiceErrorPreconditionFailedException = {
  name: "PreconditionFailedException",
  retryable: null,
  schema: Schemas_PreconditionFailedException,
};

const lexModelBuildingServiceErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas_ResourceInUseException,
};

const lexModelBuildingServiceErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const createBotVersionOperation = () =>
  ({
    name: "CreateBotVersion",
    method: "POST",
    path: "/bots/:name/versions",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateBotVersionRequest.mapFields(
        FxStruct_pick(["name"]),
      ),
      payload: Schemas_CreateBotVersionRequest.mapFields(
        FxStruct_pick(["checksum"]),
      ),
    },
    input: Schemas_CreateBotVersionRequest,
    output: Schemas_CreateBotVersionResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorConflictException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
      lexModelBuildingServiceErrorPreconditionFailedException,
    ],
  }) as const;

const createIntentVersionOperation = () =>
  ({
    name: "CreateIntentVersion",
    method: "POST",
    path: "/intents/:name/versions",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateIntentVersionRequest.mapFields(
        FxStruct_pick(["name"]),
      ),
      payload: Schemas_CreateIntentVersionRequest.mapFields(
        FxStruct_pick(["checksum"]),
      ),
    },
    input: Schemas_CreateIntentVersionRequest,
    output: Schemas_CreateIntentVersionResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorConflictException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
      lexModelBuildingServiceErrorPreconditionFailedException,
    ],
  }) as const;

const createSlotTypeVersionOperation = () =>
  ({
    name: "CreateSlotTypeVersion",
    method: "POST",
    path: "/slottypes/:name/versions",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateSlotTypeVersionRequest.mapFields(
        FxStruct_pick(["name"]),
      ),
      payload: Schemas_CreateSlotTypeVersionRequest.mapFields(
        FxStruct_pick(["checksum"]),
      ),
    },
    input: Schemas_CreateSlotTypeVersionRequest,
    output: Schemas_CreateSlotTypeVersionResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorConflictException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
      lexModelBuildingServiceErrorPreconditionFailedException,
    ],
  }) as const;

const deleteBotOperation = () =>
  ({
    name: "DeleteBot",
    method: "DELETE",
    path: "/bots/:name",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteBotRequest.mapFields(FxStruct_pick(["name"])),
    },
    input: Schemas_DeleteBotRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorConflictException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
      lexModelBuildingServiceErrorResourceInUseException,
    ],
  }) as const;

const deleteBotAliasOperation = () =>
  ({
    name: "DeleteBotAlias",
    method: "DELETE",
    path: "/bots/:botName/aliases/:name",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteBotAliasRequest.mapFields(
        FxStruct_pick(["botName", "name"]),
      ),
    },
    input: Schemas_DeleteBotAliasRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorConflictException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
      lexModelBuildingServiceErrorResourceInUseException,
    ],
  }) as const;

const deleteBotChannelAssociationOperation = () =>
  ({
    name: "DeleteBotChannelAssociation",
    method: "DELETE",
    path: "/bots/:botName/aliases/:botAlias/channels/:name",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteBotChannelAssociationRequest.mapFields(
        FxStruct_pick(["botName", "botAlias", "name"]),
      ),
    },
    input: Schemas_DeleteBotChannelAssociationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorConflictException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
    ],
  }) as const;

const deleteBotVersionOperation = () =>
  ({
    name: "DeleteBotVersion",
    method: "DELETE",
    path: "/bots/:name/versions/:version",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteBotVersionRequest.mapFields(
        FxStruct_pick(["name", "version"]),
      ),
    },
    input: Schemas_DeleteBotVersionRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorConflictException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
      lexModelBuildingServiceErrorResourceInUseException,
    ],
  }) as const;

const deleteIntentOperation = () =>
  ({
    name: "DeleteIntent",
    method: "DELETE",
    path: "/intents/:name",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteIntentRequest.mapFields(FxStruct_pick(["name"])),
    },
    input: Schemas_DeleteIntentRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorConflictException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
      lexModelBuildingServiceErrorResourceInUseException,
    ],
  }) as const;

const deleteIntentVersionOperation = () =>
  ({
    name: "DeleteIntentVersion",
    method: "DELETE",
    path: "/intents/:name/versions/:version",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteIntentVersionRequest.mapFields(
        FxStruct_pick(["name", "version"]),
      ),
    },
    input: Schemas_DeleteIntentVersionRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorConflictException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
      lexModelBuildingServiceErrorResourceInUseException,
    ],
  }) as const;

const deleteSlotTypeOperation = () =>
  ({
    name: "DeleteSlotType",
    method: "DELETE",
    path: "/slottypes/:name",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteSlotTypeRequest.mapFields(FxStruct_pick(["name"])),
    },
    input: Schemas_DeleteSlotTypeRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorConflictException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
      lexModelBuildingServiceErrorResourceInUseException,
    ],
  }) as const;

const deleteSlotTypeVersionOperation = () =>
  ({
    name: "DeleteSlotTypeVersion",
    method: "DELETE",
    path: "/slottypes/:name/version/:version",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteSlotTypeVersionRequest.mapFields(
        FxStruct_pick(["name", "version"]),
      ),
    },
    input: Schemas_DeleteSlotTypeVersionRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorConflictException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
      lexModelBuildingServiceErrorResourceInUseException,
    ],
  }) as const;

const deleteUtterancesOperation = () =>
  ({
    name: "DeleteUtterances",
    method: "DELETE",
    path: "/bots/:botName/utterances/:userId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteUtterancesRequest.mapFields(
        FxStruct_pick(["botName", "userId"]),
      ),
    },
    input: Schemas_DeleteUtterancesRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
    ],
  }) as const;

const getBotOperation = () =>
  ({
    name: "GetBot",
    method: "GET",
    path: "/bots/:name/versions/:versionOrAlias",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBotRequest.mapFields(
        FxStruct_pick(["name", "versionOrAlias"]),
      ),
    },
    input: Schemas_GetBotRequest,
    output: Schemas_GetBotResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
    ],
  }) as const;

const getBotAliasOperation = () =>
  ({
    name: "GetBotAlias",
    method: "GET",
    path: "/bots/:botName/aliases/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBotAliasRequest.mapFields(
        FxStruct_pick(["botName", "name"]),
      ),
    },
    input: Schemas_GetBotAliasRequest,
    output: Schemas_GetBotAliasResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
    ],
  }) as const;

const getBotAliasesOperation = () =>
  ({
    name: "GetBotAliases",
    method: "GET",
    path: "/bots/:botName/aliases",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBotAliasesRequest.mapFields(
        FxStruct_pick(["botName"]),
      ),
      query: Schemas_GetBotAliasesRequest.mapFields(
        FxStruct_pick(["nameContains", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_GetBotAliasesRequest,
    output: Schemas_GetBotAliasesResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
    ],
  }) as const;

const getBotChannelAssociationOperation = () =>
  ({
    name: "GetBotChannelAssociation",
    method: "GET",
    path: "/bots/:botName/aliases/:botAlias/channels/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBotChannelAssociationRequest.mapFields(
        FxStruct_pick(["botName", "botAlias", "name"]),
      ),
    },
    input: Schemas_GetBotChannelAssociationRequest,
    output: Schemas_GetBotChannelAssociationResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
    ],
  }) as const;

const getBotChannelAssociationsOperation = () =>
  ({
    name: "GetBotChannelAssociations",
    method: "GET",
    path: "/bots/:botName/aliases/:botAlias/channels",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBotChannelAssociationsRequest.mapFields(
        FxStruct_pick(["botName", "botAlias"]),
      ),
      query: Schemas_GetBotChannelAssociationsRequest.mapFields(
        FxStruct_pick(["nameContains", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_GetBotChannelAssociationsRequest,
    output: Schemas_GetBotChannelAssociationsResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
    ],
  }) as const;

const getBotVersionsOperation = () =>
  ({
    name: "GetBotVersions",
    method: "GET",
    path: "/bots/:name/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBotVersionsRequest.mapFields(FxStruct_pick(["name"])),
      query: Schemas_GetBotVersionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_GetBotVersionsRequest,
    output: Schemas_GetBotVersionsResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
    ],
  }) as const;

const getBotsOperation = () =>
  ({
    name: "GetBots",
    method: "GET",
    path: "/bots",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetBotsRequest.mapFields(
        FxStruct_pick(["nameContains", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_GetBotsRequest,
    output: Schemas_GetBotsResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
    ],
  }) as const;

const getBuiltinIntentOperation = () =>
  ({
    name: "GetBuiltinIntent",
    method: "GET",
    path: "/builtins/intents/:signature",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBuiltinIntentRequest.mapFields(
        FxStruct_pick(["signature"]),
      ),
    },
    input: Schemas_GetBuiltinIntentRequest,
    output: Schemas_GetBuiltinIntentResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
    ],
  }) as const;

const getBuiltinIntentsOperation = () =>
  ({
    name: "GetBuiltinIntents",
    method: "GET",
    path: "/builtins/intents",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetBuiltinIntentsRequest.mapFields(
        FxStruct_pick([
          "nextToken",
          "maxResults",
          "signatureContains",
          "locale",
        ]),
      ),
    },
    input: Schemas_GetBuiltinIntentsRequest,
    output: Schemas_GetBuiltinIntentsResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
    ],
  }) as const;

const getBuiltinSlotTypesOperation = () =>
  ({
    name: "GetBuiltinSlotTypes",
    method: "GET",
    path: "/builtins/slottypes",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetBuiltinSlotTypesRequest.mapFields(
        FxStruct_pick([
          "nextToken",
          "maxResults",
          "signatureContains",
          "locale",
        ]),
      ),
    },
    input: Schemas_GetBuiltinSlotTypesRequest,
    output: Schemas_GetBuiltinSlotTypesResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
    ],
  }) as const;

const getExportOperation = () =>
  ({
    name: "GetExport",
    method: "GET",
    path: "/exports",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetExportRequest.mapFields(
        FxStruct_pick(["exportType", "name", "version", "resourceType"]),
      ),
    },
    input: Schemas_GetExportRequest,
    output: Schemas_GetExportResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
    ],
  }) as const;

const getImportOperation = () =>
  ({
    name: "GetImport",
    method: "GET",
    path: "/imports/:importId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetImportRequest.mapFields(FxStruct_pick(["importId"])),
    },
    input: Schemas_GetImportRequest,
    output: Schemas_GetImportResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
    ],
  }) as const;

const getIntentOperation = () =>
  ({
    name: "GetIntent",
    method: "GET",
    path: "/intents/:name/versions/:version",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetIntentRequest.mapFields(
        FxStruct_pick(["name", "version"]),
      ),
    },
    input: Schemas_GetIntentRequest,
    output: Schemas_GetIntentResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
    ],
  }) as const;

const getIntentVersionsOperation = () =>
  ({
    name: "GetIntentVersions",
    method: "GET",
    path: "/intents/:name/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetIntentVersionsRequest.mapFields(
        FxStruct_pick(["name"]),
      ),
      query: Schemas_GetIntentVersionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_GetIntentVersionsRequest,
    output: Schemas_GetIntentVersionsResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
    ],
  }) as const;

const getIntentsOperation = () =>
  ({
    name: "GetIntents",
    method: "GET",
    path: "/intents",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetIntentsRequest.mapFields(
        FxStruct_pick(["nameContains", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_GetIntentsRequest,
    output: Schemas_GetIntentsResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
    ],
  }) as const;

const getMigrationOperation = () =>
  ({
    name: "GetMigration",
    method: "GET",
    path: "/migrations/:migrationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMigrationRequest.mapFields(
        FxStruct_pick(["migrationId"]),
      ),
    },
    input: Schemas_GetMigrationRequest,
    output: Schemas_GetMigrationResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
    ],
  }) as const;

const getMigrationsOperation = () =>
  ({
    name: "GetMigrations",
    method: "GET",
    path: "/migrations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetMigrationsRequest.mapFields(
        FxStruct_pick([
          "v1BotNameContains",
          "sortByOrder",
          "maxResults",
          "nextToken",
          "migrationStatusEquals",
          "sortByAttribute",
        ]),
      ),
    },
    input: Schemas_GetMigrationsRequest,
    output: Schemas_GetMigrationsResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
    ],
  }) as const;

const getSlotTypeOperation = () =>
  ({
    name: "GetSlotType",
    method: "GET",
    path: "/slottypes/:name/versions/:version",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSlotTypeRequest.mapFields(
        FxStruct_pick(["name", "version"]),
      ),
    },
    input: Schemas_GetSlotTypeRequest,
    output: Schemas_GetSlotTypeResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
    ],
  }) as const;

const getSlotTypeVersionsOperation = () =>
  ({
    name: "GetSlotTypeVersions",
    method: "GET",
    path: "/slottypes/:name/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSlotTypeVersionsRequest.mapFields(
        FxStruct_pick(["name"]),
      ),
      query: Schemas_GetSlotTypeVersionsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_GetSlotTypeVersionsRequest,
    output: Schemas_GetSlotTypeVersionsResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
    ],
  }) as const;

const getSlotTypesOperation = () =>
  ({
    name: "GetSlotTypes",
    method: "GET",
    path: "/slottypes",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetSlotTypesRequest.mapFields(
        FxStruct_pick(["nameContains", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_GetSlotTypesRequest,
    output: Schemas_GetSlotTypesResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
    ],
  }) as const;

const getUtterancesViewOperation = () =>
  ({
    name: "GetUtterancesView",
    method: "GET",
    path: "/bots/:botName/utterances?view=aggregation",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetUtterancesViewRequest.mapFields(
        FxStruct_pick(["botName"]),
      ),
      query: Schemas_GetUtterancesViewRequest.mapFields(
        FxStruct_pick(["statusType", "botVersions"]),
      ).pipe(
        FxSchema_encodeKeys({
          statusType: "status_type",
          botVersions: "bot_versions",
        }),
      ),
    },
    input: Schemas_GetUtterancesViewRequest,
    output: Schemas_GetUtterancesViewResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceArn",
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
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
    ],
  }) as const;

const putBotOperation = () =>
  ({
    name: "PutBot",
    method: "PUT",
    path: "/bots/:name/versions/$LATEST",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutBotRequest.mapFields(FxStruct_pick(["name"])),
      payload: Schemas_PutBotRequest.mapFields(
        FxStruct_pick([
          "nluIntentConfidenceThreshold",
          "createVersion",
          "intents",
          "enableModelImprovements",
          "processBehavior",
          "detectSentiment",
          "description",
          "idleSessionTTLInSeconds",
          "locale",
          "tags",
          "voiceId",
          "clarificationPrompt",
          "checksum",
          "childDirected",
          "abortStatement",
        ]),
      ),
    },
    input: Schemas_PutBotRequest,
    output: Schemas_PutBotResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorConflictException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorPreconditionFailedException,
    ],
  }) as const;

const putBotAliasOperation = () =>
  ({
    name: "PutBotAlias",
    method: "PUT",
    path: "/bots/:botName/aliases/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutBotAliasRequest.mapFields(
        FxStruct_pick(["botName", "name"]),
      ),
      payload: Schemas_PutBotAliasRequest.mapFields(
        FxStruct_pick([
          "checksum",
          "conversationLogs",
          "description",
          "botVersion",
          "tags",
        ]),
      ),
    },
    input: Schemas_PutBotAliasRequest,
    output: Schemas_PutBotAliasResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorConflictException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorPreconditionFailedException,
    ],
  }) as const;

const putIntentOperation = () =>
  ({
    name: "PutIntent",
    method: "PUT",
    path: "/intents/:name/versions/$LATEST",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutIntentRequest.mapFields(FxStruct_pick(["name"])),
      payload: Schemas_PutIntentRequest.mapFields(
        FxStruct_pick([
          "createVersion",
          "sampleUtterances",
          "parentIntentSignature",
          "conclusionStatement",
          "description",
          "followUpPrompt",
          "fulfillmentActivity",
          "slots",
          "rejectionStatement",
          "inputContexts",
          "outputContexts",
          "confirmationPrompt",
          "checksum",
          "kendraConfiguration",
          "dialogCodeHook",
        ]),
      ),
    },
    input: Schemas_PutIntentRequest,
    output: Schemas_PutIntentResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorConflictException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorPreconditionFailedException,
    ],
  }) as const;

const putSlotTypeOperation = () =>
  ({
    name: "PutSlotType",
    method: "PUT",
    path: "/slottypes/:name/versions/$LATEST",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutSlotTypeRequest.mapFields(FxStruct_pick(["name"])),
      payload: Schemas_PutSlotTypeRequest.mapFields(
        FxStruct_pick([
          "valueSelectionStrategy",
          "createVersion",
          "slotTypeConfigurations",
          "parentSlotTypeSignature",
          "checksum",
          "description",
          "enumerationValues",
        ]),
      ),
    },
    input: Schemas_PutSlotTypeRequest,
    output: Schemas_PutSlotTypeResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorConflictException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorPreconditionFailedException,
    ],
  }) as const;

const startImportOperation = () =>
  ({
    name: "StartImport",
    method: "POST",
    path: "/imports",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_StartImportRequest.mapFields(
        FxStruct_pick(["payload", "mergeStrategy", "resourceType", "tags"]),
      ),
    },
    input: Schemas_StartImportRequest,
    output: Schemas_StartImportResponseContent,
    errors: [
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
    ],
  }) as const;

const startMigrationOperation = () =>
  ({
    name: "StartMigration",
    method: "POST",
    path: "/migrations",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_StartMigrationRequest.mapFields(
        FxStruct_pick([
          "v2BotName",
          "v1BotVersion",
          "v2BotRole",
          "v1BotName",
          "migrationStrategy",
        ]),
      ),
    },
    input: Schemas_StartMigrationRequest,
    output: Schemas_StartMigrationResponseContent,
    errors: [
      lexModelBuildingServiceErrorAccessDeniedException,
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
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
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorConflictException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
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
      lexModelBuildingServiceErrorBadRequestException,
      lexModelBuildingServiceErrorConflictException,
      lexModelBuildingServiceErrorInternalFailureException,
      lexModelBuildingServiceErrorLimitExceededException,
      lexModelBuildingServiceErrorNotFoundException,
    ],
  }) as const;

/** Creates a new version of the bot based on the $LATEST version. If the $LATEST version of this resource hasn't changed since you created the last version, Amazon Lex doesn't create a new version. It returns the last created version. */
export const makeCreateBotVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(
      createBotVersionOperation(),
    ),
  );

/** Creates a new version of an intent based on the $LATEST version of the intent. If the $LATEST version of this intent hasn't changed since you last updated it, Amazon Lex doesn't create a new version. It returns the last version you created. */
export const makeCreateIntentVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(
      createIntentVersionOperation(),
    ),
  );

/** Creates a new version of a slot type based on the $LATEST version of the specified slot type. If the $LATEST version of this resource has not changed since the last version that you created, Amazon Lex doesn't create a new version. It returns the last version that you created. */
export const makeCreateSlotTypeVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(
      createSlotTypeVersionOperation(),
    ),
  );

/** Deletes all versions of the bot, including the $LATEST version. To delete a specific version of the bot, use the DeleteBotVersion operation. The DeleteBot operation doesn't immediately remove the bot schema. Instead, it is marked for deletion and removed later. Success means AWS accepted the request. */
export const makeDeleteBot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(deleteBotOperation()),
  );

/** Deletes an alias for the specified bot. Success means AWS accepted the request. */
export const makeDeleteBotAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(
      deleteBotAliasOperation(),
    ),
  );

/** Deletes the association between an Amazon Lex bot and a messaging platform. Success means AWS accepted the request. */
export const makeDeleteBotChannelAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(
      deleteBotChannelAssociationOperation(),
    ),
  );

/** Deletes a specific version of a bot. To delete all versions of a bot, use the DeleteBot operation. Success means AWS accepted the request. */
export const makeDeleteBotVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(
      deleteBotVersionOperation(),
    ),
  );

/** Deletes all versions of the intent, including the $LATEST version. To delete a specific version of the intent, use the DeleteIntentVersion operation. Success means AWS accepted the request. */
export const makeDeleteIntent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(deleteIntentOperation()),
  );

/** Deletes a specific version of an intent. To delete all versions of a intent, use the DeleteIntent operation. Success means AWS accepted the request. */
export const makeDeleteIntentVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(
      deleteIntentVersionOperation(),
    ),
  );

/** Deletes all versions of the slot type, including the $LATEST version. To delete a specific version of the slot type, use the DeleteSlotTypeVersion operation. Success means AWS accepted the request. */
export const makeDeleteSlotType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(
      deleteSlotTypeOperation(),
    ),
  );

/** Deletes a specific version of a slot type. To delete all versions of a slot type, use the DeleteSlotType operation. Success means AWS accepted the request. */
export const makeDeleteSlotTypeVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(
      deleteSlotTypeVersionOperation(),
    ),
  );

/** Deletes stored utterances. Success means AWS accepted the request. */
export const makeDeleteUtterances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(
      deleteUtterancesOperation(),
    ),
  );

/** Returns metadata information for a specific bot. You must provide the bot name and the bot version or alias. */
export const makeGetBot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(getBotOperation()),
  );

/** Returns information about an Amazon Lex bot alias. For more information about aliases, see versioning-aliases. */
export const makeGetBotAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(getBotAliasOperation()),
  );

/** Returns a list of aliases for a specified Amazon Lex bot. This call returns one page. Use getBotAliasesPages to read subsequent pages. */
export const makeGetBotAliases = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(getBotAliasesOperation()),
  );

/** Returns information about the association between an Amazon Lex bot and a messaging platform. */
export const makeGetBotChannelAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(
      getBotChannelAssociationOperation(),
    ),
  );

/** Returns a list of all of the channels associated with the specified bot. This call returns one page. Use getBotChannelAssociationsPages to read subsequent pages. */
export const makeGetBotChannelAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(
      getBotChannelAssociationsOperation(),
    ),
  );

/** Gets information about all of the versions of a bot. This call returns one page. Use getBotVersionsPages to read subsequent pages. */
export const makeGetBotVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(
      getBotVersionsOperation(),
    ),
  );

/** Returns bot information as follows: This call returns one page. Use getBotsPages to read subsequent pages. */
export const makeGetBots = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(getBotsOperation()),
  );

/** Returns information about a built-in intent. */
export const makeGetBuiltinIntent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(
      getBuiltinIntentOperation(),
    ),
  );

/** Gets a list of built-in intents that meet the specified criteria. This call returns one page. Use getBuiltinIntentsPages to read subsequent pages. */
export const makeGetBuiltinIntents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(
      getBuiltinIntentsOperation(),
    ),
  );

/** Gets a list of built-in slot types that meet the specified criteria. This call returns one page. Use getBuiltinSlotTypesPages to read subsequent pages. */
export const makeGetBuiltinSlotTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(
      getBuiltinSlotTypesOperation(),
    ),
  );

/** Exports the contents of a Amazon Lex resource in a specified format. */
export const makeGetExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(getExportOperation()),
  );

/** Gets information about an import job started with the StartImport operation. */
export const makeGetImport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(getImportOperation()),
  );

/** Returns information about an intent. In addition to the intent name, you must specify the intent version. */
export const makeGetIntent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(getIntentOperation()),
  );

/** Gets information about all of the versions of an intent. This call returns one page. Use getIntentVersionsPages to read subsequent pages. */
export const makeGetIntentVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(
      getIntentVersionsOperation(),
    ),
  );

/** Returns intent information as follows: This call returns one page. Use getIntentsPages to read subsequent pages. */
export const makeGetIntents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(getIntentsOperation()),
  );

/** Provides details about an ongoing or complete migration from an Amazon Lex V1 bot to an Amazon Lex V2 bot. Use this operation to view the migration alerts and warnings related to the migration. */
export const makeGetMigration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(getMigrationOperation()),
  );

/** Gets a list of migrations between Amazon Lex V1 and Amazon Lex V2. This call returns one page. Use getMigrationsPages to read subsequent pages. */
export const makeGetMigrations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(getMigrationsOperation()),
  );

/** Returns information about a specific version of a slot type. In addition to specifying the slot type name, you must specify the slot type version. */
export const makeGetSlotType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(getSlotTypeOperation()),
  );

/** Gets information about all versions of a slot type. This call returns one page. Use getSlotTypeVersionsPages to read subsequent pages. */
export const makeGetSlotTypeVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(
      getSlotTypeVersionsOperation(),
    ),
  );

/** Returns slot type information as follows: This call returns one page. Use getSlotTypesPages to read subsequent pages. */
export const makeGetSlotTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(getSlotTypesOperation()),
  );

/** Use the GetUtterancesView operation to get information about the utterances that your users have made to your bot. You can use this list to tune the utterances that your bot responds to. */
export const makeGetUtterancesView = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(
      getUtterancesViewOperation(),
    ),
  );

/** Gets a list of tags associated with the specified resource. Only bots, bot aliases, and bot channels can have tags associated with them. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(
      listTagsForResourceOperation(),
    ),
  );

/** Creates an Amazon Lex conversational bot or replaces an existing bot. When you create or update a bot you are only required to specify a name, a locale, and whether the bot is directed toward children under age 13. You can use this to add intents later, or to remove intents from an existing bot. When you create a bot with the minimum information, the bot is created or updated but Amazon Lex returns the response FAILED. You can build the bot after you add one or more intents. For more information about Amazon Lex bots, see how-it-works. */
export const makePutBot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(putBotOperation()),
  );

/** Creates an alias for the specified version of the bot or replaces an alias for the specified bot. To change the version of the bot that the alias points to, replace the alias. For more information about aliases, see versioning-aliases. */
export const makePutBotAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(putBotAliasOperation()),
  );

/** Creates an intent or replaces an existing intent. */
export const makePutIntent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(putIntentOperation()),
  );

/** Creates a custom slot type or replaces an existing custom slot type. */
export const makePutSlotType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(putSlotTypeOperation()),
  );

/** Starts a job to import a resource to Amazon Lex. */
export const makeStartImport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(startImportOperation()),
  );

/** Starts migrating a bot from Amazon Lex V1 to Amazon Lex V2. Migrate your bot when you want to take advantage of the new features of Amazon Lex V2. */
export const makeStartMigration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(
      startMigrationOperation(),
    ),
  );

/** Adds the specified tags to the specified resource. If a tag key already exists, the existing value is replaced with the new value. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(tagResourceOperation()),
  );

/** Removes tags from a bot, bot alias or bot channel. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelBuildingServiceService)(untagResourceOperation()),
  );

/** The makeLexModelBuildingServiceClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeLexModelBuildingServiceClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(lexModelBuildingServiceService);
    const bindOperationPages = aws.bindOperationPages(
      lexModelBuildingServiceService,
    );
    const getBotAliasesOperationDefinition = getBotAliasesOperation();
    const getBotChannelAssociationsOperationDefinition =
      getBotChannelAssociationsOperation();
    const getBotVersionsOperationDefinition = getBotVersionsOperation();
    const getBotsOperationDefinition = getBotsOperation();
    const getBuiltinIntentsOperationDefinition = getBuiltinIntentsOperation();
    const getBuiltinSlotTypesOperationDefinition =
      getBuiltinSlotTypesOperation();
    const getIntentVersionsOperationDefinition = getIntentVersionsOperation();
    const getIntentsOperationDefinition = getIntentsOperation();
    const getMigrationsOperationDefinition = getMigrationsOperation();
    const getSlotTypeVersionsOperationDefinition =
      getSlotTypeVersionsOperation();
    const getSlotTypesOperationDefinition = getSlotTypesOperation();
    return {
      /** Creates a new version of the bot based on the $LATEST version. If the $LATEST version of this resource hasn't changed since you created the last version, Amazon Lex doesn't create a new version. It returns the last created version. */
      createBotVersion: bindOperation(createBotVersionOperation()),
      /** Creates a new version of an intent based on the $LATEST version of the intent. If the $LATEST version of this intent hasn't changed since you last updated it, Amazon Lex doesn't create a new version. It returns the last version you created. */
      createIntentVersion: bindOperation(createIntentVersionOperation()),
      /** Creates a new version of a slot type based on the $LATEST version of the specified slot type. If the $LATEST version of this resource has not changed since the last version that you created, Amazon Lex doesn't create a new version. It returns the last version that you created. */
      createSlotTypeVersion: bindOperation(createSlotTypeVersionOperation()),
      /** Deletes all versions of the bot, including the $LATEST version. To delete a specific version of the bot, use the DeleteBotVersion operation. The DeleteBot operation doesn't immediately remove the bot schema. Instead, it is marked for deletion and removed later. Success means AWS accepted the request. */
      deleteBot: bindOperation(deleteBotOperation()),
      /** Deletes an alias for the specified bot. Success means AWS accepted the request. */
      deleteBotAlias: bindOperation(deleteBotAliasOperation()),
      /** Deletes the association between an Amazon Lex bot and a messaging platform. Success means AWS accepted the request. */
      deleteBotChannelAssociation: bindOperation(
        deleteBotChannelAssociationOperation(),
      ),
      /** Deletes a specific version of a bot. To delete all versions of a bot, use the DeleteBot operation. Success means AWS accepted the request. */
      deleteBotVersion: bindOperation(deleteBotVersionOperation()),
      /** Deletes all versions of the intent, including the $LATEST version. To delete a specific version of the intent, use the DeleteIntentVersion operation. Success means AWS accepted the request. */
      deleteIntent: bindOperation(deleteIntentOperation()),
      /** Deletes a specific version of an intent. To delete all versions of a intent, use the DeleteIntent operation. Success means AWS accepted the request. */
      deleteIntentVersion: bindOperation(deleteIntentVersionOperation()),
      /** Deletes all versions of the slot type, including the $LATEST version. To delete a specific version of the slot type, use the DeleteSlotTypeVersion operation. Success means AWS accepted the request. */
      deleteSlotType: bindOperation(deleteSlotTypeOperation()),
      /** Deletes a specific version of a slot type. To delete all versions of a slot type, use the DeleteSlotType operation. Success means AWS accepted the request. */
      deleteSlotTypeVersion: bindOperation(deleteSlotTypeVersionOperation()),
      /** Deletes stored utterances. Success means AWS accepted the request. */
      deleteUtterances: bindOperation(deleteUtterancesOperation()),
      /** Returns metadata information for a specific bot. You must provide the bot name and the bot version or alias. */
      getBot: bindOperation(getBotOperation()),
      /** Returns information about an Amazon Lex bot alias. For more information about aliases, see versioning-aliases. */
      getBotAlias: bindOperation(getBotAliasOperation()),
      /** Returns a list of aliases for a specified Amazon Lex bot. This call returns one page. Use getBotAliasesPages to read subsequent pages. */
      getBotAliases: bindOperation(getBotAliasesOperationDefinition),
      /** Returns information about the association between an Amazon Lex bot and a messaging platform. */
      getBotChannelAssociation: bindOperation(
        getBotChannelAssociationOperation(),
      ),
      /** Returns a list of all of the channels associated with the specified bot. This call returns one page. Use getBotChannelAssociationsPages to read subsequent pages. */
      getBotChannelAssociations: bindOperation(
        getBotChannelAssociationsOperationDefinition,
      ),
      /** Gets information about all of the versions of a bot. This call returns one page. Use getBotVersionsPages to read subsequent pages. */
      getBotVersions: bindOperation(getBotVersionsOperationDefinition),
      /** Returns bot information as follows: This call returns one page. Use getBotsPages to read subsequent pages. */
      getBots: bindOperation(getBotsOperationDefinition),
      /** Returns information about a built-in intent. */
      getBuiltinIntent: bindOperation(getBuiltinIntentOperation()),
      /** Gets a list of built-in intents that meet the specified criteria. This call returns one page. Use getBuiltinIntentsPages to read subsequent pages. */
      getBuiltinIntents: bindOperation(getBuiltinIntentsOperationDefinition),
      /** Gets a list of built-in slot types that meet the specified criteria. This call returns one page. Use getBuiltinSlotTypesPages to read subsequent pages. */
      getBuiltinSlotTypes: bindOperation(
        getBuiltinSlotTypesOperationDefinition,
      ),
      /** Exports the contents of a Amazon Lex resource in a specified format. */
      getExport: bindOperation(getExportOperation()),
      /** Gets information about an import job started with the StartImport operation. */
      getImport: bindOperation(getImportOperation()),
      /** Returns information about an intent. In addition to the intent name, you must specify the intent version. */
      getIntent: bindOperation(getIntentOperation()),
      /** Gets information about all of the versions of an intent. This call returns one page. Use getIntentVersionsPages to read subsequent pages. */
      getIntentVersions: bindOperation(getIntentVersionsOperationDefinition),
      /** Returns intent information as follows: This call returns one page. Use getIntentsPages to read subsequent pages. */
      getIntents: bindOperation(getIntentsOperationDefinition),
      /** Provides details about an ongoing or complete migration from an Amazon Lex V1 bot to an Amazon Lex V2 bot. Use this operation to view the migration alerts and warnings related to the migration. */
      getMigration: bindOperation(getMigrationOperation()),
      /** Gets a list of migrations between Amazon Lex V1 and Amazon Lex V2. This call returns one page. Use getMigrationsPages to read subsequent pages. */
      getMigrations: bindOperation(getMigrationsOperationDefinition),
      /** Returns information about a specific version of a slot type. In addition to specifying the slot type name, you must specify the slot type version. */
      getSlotType: bindOperation(getSlotTypeOperation()),
      /** Gets information about all versions of a slot type. This call returns one page. Use getSlotTypeVersionsPages to read subsequent pages. */
      getSlotTypeVersions: bindOperation(
        getSlotTypeVersionsOperationDefinition,
      ),
      /** Returns slot type information as follows: This call returns one page. Use getSlotTypesPages to read subsequent pages. */
      getSlotTypes: bindOperation(getSlotTypesOperationDefinition),
      /** Use the GetUtterancesView operation to get information about the utterances that your users have made to your bot. You can use this list to tune the utterances that your bot responds to. */
      getUtterancesView: bindOperation(getUtterancesViewOperation()),
      /** Gets a list of tags associated with the specified resource. Only bots, bot aliases, and bot channels can have tags associated with them. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Creates an Amazon Lex conversational bot or replaces an existing bot. When you create or update a bot you are only required to specify a name, a locale, and whether the bot is directed toward children under age 13. You can use this to add intents later, or to remove intents from an existing bot. When you create a bot with the minimum information, the bot is created or updated but Amazon Lex returns the response FAILED. You can build the bot after you add one or more intents. For more information about Amazon Lex bots, see how-it-works. */
      putBot: bindOperation(putBotOperation()),
      /** Creates an alias for the specified version of the bot or replaces an alias for the specified bot. To change the version of the bot that the alias points to, replace the alias. For more information about aliases, see versioning-aliases. */
      putBotAlias: bindOperation(putBotAliasOperation()),
      /** Creates an intent or replaces an existing intent. */
      putIntent: bindOperation(putIntentOperation()),
      /** Creates a custom slot type or replaces an existing custom slot type. */
      putSlotType: bindOperation(putSlotTypeOperation()),
      /** Starts a job to import a resource to Amazon Lex. */
      startImport: bindOperation(startImportOperation()),
      /** Starts migrating a bot from Amazon Lex V1 to Amazon Lex V2. Migrate your bot when you want to take advantage of the new features of Amazon Lex V2. */
      startMigration: bindOperation(startMigrationOperation()),
      /** Adds the specified tags to the specified resource. If a tag key already exists, the existing value is replaced with the new value. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from a bot, bot alias or bot channel. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getBotAliasesPages: bindOperationPages(getBotAliasesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getBotChannelAssociationsPages: bindOperationPages(
        getBotChannelAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getBotVersionsPages: bindOperationPages(
        getBotVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getBotsPages: bindOperationPages(getBotsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getBuiltinIntentsPages: bindOperationPages(
        getBuiltinIntentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getBuiltinSlotTypesPages: bindOperationPages(
        getBuiltinSlotTypesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getIntentVersionsPages: bindOperationPages(
        getIntentVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getIntentsPages: bindOperationPages(getIntentsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getMigrationsPages: bindOperationPages(getMigrationsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getSlotTypeVersionsPages: bindOperationPages(
        getSlotTypeVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getSlotTypesPages: bindOperationPages(getSlotTypesOperationDefinition),
    };
  },
);
