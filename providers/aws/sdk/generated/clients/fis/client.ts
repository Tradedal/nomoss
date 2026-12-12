import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  ConflictException as Schemas_ConflictException,
  CreateExperimentTemplateRequest as Schemas_CreateExperimentTemplateRequest,
  CreateExperimentTemplateResponseContent as Schemas_CreateExperimentTemplateResponseContent,
  CreateTargetAccountConfigurationRequest as Schemas_CreateTargetAccountConfigurationRequest,
  CreateTargetAccountConfigurationResponseContent as Schemas_CreateTargetAccountConfigurationResponseContent,
  DeleteExperimentTemplateRequest as Schemas_DeleteExperimentTemplateRequest,
  DeleteExperimentTemplateResponseContent as Schemas_DeleteExperimentTemplateResponseContent,
  DeleteTargetAccountConfigurationRequest as Schemas_DeleteTargetAccountConfigurationRequest,
  DeleteTargetAccountConfigurationResponseContent as Schemas_DeleteTargetAccountConfigurationResponseContent,
  GetActionRequest as Schemas_GetActionRequest,
  GetActionResponseContent as Schemas_GetActionResponseContent,
  GetExperimentRequest as Schemas_GetExperimentRequest,
  GetExperimentResponseContent as Schemas_GetExperimentResponseContent,
  GetExperimentTargetAccountConfigurationRequest as Schemas_GetExperimentTargetAccountConfigurationRequest,
  GetExperimentTargetAccountConfigurationResponseContent as Schemas_GetExperimentTargetAccountConfigurationResponseContent,
  GetExperimentTemplateRequest as Schemas_GetExperimentTemplateRequest,
  GetExperimentTemplateResponseContent as Schemas_GetExperimentTemplateResponseContent,
  GetSafetyLeverRequest as Schemas_GetSafetyLeverRequest,
  GetSafetyLeverResponseContent as Schemas_GetSafetyLeverResponseContent,
  GetTargetAccountConfigurationRequest as Schemas_GetTargetAccountConfigurationRequest,
  GetTargetAccountConfigurationResponseContent as Schemas_GetTargetAccountConfigurationResponseContent,
  GetTargetResourceTypeRequest as Schemas_GetTargetResourceTypeRequest,
  GetTargetResourceTypeResponseContent as Schemas_GetTargetResourceTypeResponseContent,
  ListActionsRequest as Schemas_ListActionsRequest,
  ListActionsResponseContent as Schemas_ListActionsResponseContent,
  ListExperimentResolvedTargetsRequest as Schemas_ListExperimentResolvedTargetsRequest,
  ListExperimentResolvedTargetsResponseContent as Schemas_ListExperimentResolvedTargetsResponseContent,
  ListExperimentsRequest as Schemas_ListExperimentsRequest,
  ListExperimentsResponseContent as Schemas_ListExperimentsResponseContent,
  ListExperimentTargetAccountConfigurationsRequest as Schemas_ListExperimentTargetAccountConfigurationsRequest,
  ListExperimentTargetAccountConfigurationsResponseContent as Schemas_ListExperimentTargetAccountConfigurationsResponseContent,
  ListExperimentTemplatesRequest as Schemas_ListExperimentTemplatesRequest,
  ListExperimentTemplatesResponseContent as Schemas_ListExperimentTemplatesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTargetAccountConfigurationsRequest as Schemas_ListTargetAccountConfigurationsRequest,
  ListTargetAccountConfigurationsResponseContent as Schemas_ListTargetAccountConfigurationsResponseContent,
  ListTargetResourceTypesRequest as Schemas_ListTargetResourceTypesRequest,
  ListTargetResourceTypesResponseContent as Schemas_ListTargetResourceTypesResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartExperimentRequest as Schemas_StartExperimentRequest,
  StartExperimentResponseContent as Schemas_StartExperimentResponseContent,
  StopExperimentRequest as Schemas_StopExperimentRequest,
  StopExperimentResponseContent as Schemas_StopExperimentResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateExperimentTemplateRequest as Schemas_UpdateExperimentTemplateRequest,
  UpdateExperimentTemplateResponseContent as Schemas_UpdateExperimentTemplateResponseContent,
  UpdateSafetyLeverStateRequest as Schemas_UpdateSafetyLeverStateRequest,
  UpdateSafetyLeverStateResponseContent as Schemas_UpdateSafetyLeverStateResponseContent,
  UpdateTargetAccountConfigurationRequest as Schemas_UpdateTargetAccountConfigurationRequest,
  UpdateTargetAccountConfigurationResponseContent as Schemas_UpdateTargetAccountConfigurationResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const fisService: AwsServiceDefinition = {
  service: "com.amazonaws.fis#FaultInjectionSimulator",
  version: "2020-12-01",
  protocol: "restJson1",
  signingName: "fis",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://fis.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://fis.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://fis.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://fis.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://fis.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://fis.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://fis-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://fis.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://fis-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://fis-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://fis-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://fis-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://fis-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://fis.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://fis.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://fis.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://fis.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://fis.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://fis.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://fis-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://fis-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://fis-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://fis-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://fis-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://fis-fips.{region}.api.amazonwebservices.eu",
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

const fisErrorConflictException = {
  name: "ConflictException",
  code: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const fisErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  code: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const fisErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  code: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const fisErrorValidationException = {
  name: "ValidationException",
  code: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const createExperimentTemplateOperation = () =>
  ({
    name: "CreateExperimentTemplate",
    method: "POST",
    path: "/experimentTemplates",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateExperimentTemplateRequest.mapFields(
        FxStruct_pick([
          "stopConditions",
          "experimentReportConfiguration",
          "experimentOptions",
          "clientToken",
          "roleArn",
          "description",
          "logConfiguration",
          "targets",
          "actions",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateExperimentTemplateRequest,
    output: Schemas_CreateExperimentTemplateResponseContent,
    errors: [
      fisErrorConflictException,
      fisErrorResourceNotFoundException,
      fisErrorServiceQuotaExceededException,
      fisErrorValidationException,
    ],
  }) as const;

const createTargetAccountConfigurationOperation = () =>
  ({
    name: "CreateTargetAccountConfiguration",
    method: "POST",
    path: "/experimentTemplates/:experimentTemplateId/targetAccountConfigurations/:accountId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateTargetAccountConfigurationRequest.mapFields(
        FxStruct_pick(["accountId", "experimentTemplateId"]),
      ),
      payload: Schemas_CreateTargetAccountConfigurationRequest.mapFields(
        FxStruct_pick(["clientToken", "roleArn", "description"]),
      ),
    },
    input: Schemas_CreateTargetAccountConfigurationRequest,
    output: Schemas_CreateTargetAccountConfigurationResponseContent,
    errors: [
      fisErrorConflictException,
      fisErrorResourceNotFoundException,
      fisErrorServiceQuotaExceededException,
      fisErrorValidationException,
    ],
  }) as const;

const deleteExperimentTemplateOperation = () =>
  ({
    name: "DeleteExperimentTemplate",
    method: "DELETE",
    path: "/experimentTemplates/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteExperimentTemplateRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
    },
    input: Schemas_DeleteExperimentTemplateRequest,
    output: Schemas_DeleteExperimentTemplateResponseContent,
    errors: [fisErrorResourceNotFoundException, fisErrorValidationException],
  }) as const;

const deleteTargetAccountConfigurationOperation = () =>
  ({
    name: "DeleteTargetAccountConfiguration",
    method: "DELETE",
    path: "/experimentTemplates/:experimentTemplateId/targetAccountConfigurations/:accountId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteTargetAccountConfigurationRequest.mapFields(
        FxStruct_pick(["accountId", "experimentTemplateId"]),
      ),
    },
    input: Schemas_DeleteTargetAccountConfigurationRequest,
    output: Schemas_DeleteTargetAccountConfigurationResponseContent,
    errors: [fisErrorResourceNotFoundException, fisErrorValidationException],
  }) as const;

const getActionOperation = () =>
  ({
    name: "GetAction",
    method: "GET",
    path: "/actions/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetActionRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_GetActionRequest,
    output: Schemas_GetActionResponseContent,
    errors: [fisErrorResourceNotFoundException, fisErrorValidationException],
  }) as const;

const getExperimentOperation = () =>
  ({
    name: "GetExperiment",
    method: "GET",
    path: "/experiments/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetExperimentRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_GetExperimentRequest,
    output: Schemas_GetExperimentResponseContent,
    errors: [fisErrorResourceNotFoundException, fisErrorValidationException],
  }) as const;

const getExperimentTargetAccountConfigurationOperation = () =>
  ({
    name: "GetExperimentTargetAccountConfiguration",
    method: "GET",
    path: "/experiments/:experimentId/targetAccountConfigurations/:accountId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetExperimentTargetAccountConfigurationRequest.mapFields(
        FxStruct_pick(["accountId", "experimentId"]),
      ),
    },
    input: Schemas_GetExperimentTargetAccountConfigurationRequest,
    output: Schemas_GetExperimentTargetAccountConfigurationResponseContent,
    errors: [fisErrorResourceNotFoundException, fisErrorValidationException],
  }) as const;

const getExperimentTemplateOperation = () =>
  ({
    name: "GetExperimentTemplate",
    method: "GET",
    path: "/experimentTemplates/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetExperimentTemplateRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
    },
    input: Schemas_GetExperimentTemplateRequest,
    output: Schemas_GetExperimentTemplateResponseContent,
    errors: [fisErrorResourceNotFoundException, fisErrorValidationException],
  }) as const;

const getSafetyLeverOperation = () =>
  ({
    name: "GetSafetyLever",
    method: "GET",
    path: "/safetyLevers/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSafetyLeverRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_GetSafetyLeverRequest,
    output: Schemas_GetSafetyLeverResponseContent,
    errors: [fisErrorResourceNotFoundException],
  }) as const;

const getTargetAccountConfigurationOperation = () =>
  ({
    name: "GetTargetAccountConfiguration",
    method: "GET",
    path: "/experimentTemplates/:experimentTemplateId/targetAccountConfigurations/:accountId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTargetAccountConfigurationRequest.mapFields(
        FxStruct_pick(["accountId", "experimentTemplateId"]),
      ),
    },
    input: Schemas_GetTargetAccountConfigurationRequest,
    output: Schemas_GetTargetAccountConfigurationResponseContent,
    errors: [fisErrorResourceNotFoundException, fisErrorValidationException],
  }) as const;

const getTargetResourceTypeOperation = () =>
  ({
    name: "GetTargetResourceType",
    method: "GET",
    path: "/targetResourceTypes/:resourceType",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTargetResourceTypeRequest.mapFields(
        FxStruct_pick(["resourceType"]),
      ),
    },
    input: Schemas_GetTargetResourceTypeRequest,
    output: Schemas_GetTargetResourceTypeResponseContent,
    errors: [fisErrorResourceNotFoundException, fisErrorValidationException],
  }) as const;

const listActionsOperation = () =>
  ({
    name: "ListActions",
    method: "GET",
    path: "/actions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListActionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListActionsRequest,
    output: Schemas_ListActionsResponseContent,
    errors: [fisErrorValidationException],
  }) as const;

const listExperimentResolvedTargetsOperation = () =>
  ({
    name: "ListExperimentResolvedTargets",
    method: "GET",
    path: "/experiments/:experimentId/resolvedTargets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListExperimentResolvedTargetsRequest.mapFields(
        FxStruct_pick(["experimentId"]),
      ),
      query: Schemas_ListExperimentResolvedTargetsRequest.mapFields(
        FxStruct_pick(["targetName", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListExperimentResolvedTargetsRequest,
    output: Schemas_ListExperimentResolvedTargetsResponseContent,
    errors: [fisErrorResourceNotFoundException, fisErrorValidationException],
  }) as const;

const listExperimentTargetAccountConfigurationsOperation = () =>
  ({
    name: "ListExperimentTargetAccountConfigurations",
    method: "GET",
    path: "/experiments/:experimentId/targetAccountConfigurations",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_ListExperimentTargetAccountConfigurationsRequest.mapFields(
          FxStruct_pick(["experimentId"]),
        ),
      query: Schemas_ListExperimentTargetAccountConfigurationsRequest.mapFields(
        FxStruct_pick(["nextToken"]),
      ),
    },
    input: Schemas_ListExperimentTargetAccountConfigurationsRequest,
    output: Schemas_ListExperimentTargetAccountConfigurationsResponseContent,
    errors: [fisErrorResourceNotFoundException, fisErrorValidationException],
  }) as const;

const listExperimentTemplatesOperation = () =>
  ({
    name: "ListExperimentTemplates",
    method: "GET",
    path: "/experimentTemplates",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListExperimentTemplatesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListExperimentTemplatesRequest,
    output: Schemas_ListExperimentTemplatesResponseContent,
    errors: [fisErrorValidationException],
  }) as const;

const listExperimentsOperation = () =>
  ({
    name: "ListExperiments",
    method: "GET",
    path: "/experiments",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListExperimentsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "experimentTemplateId"]),
      ),
    },
    input: Schemas_ListExperimentsRequest,
    output: Schemas_ListExperimentsResponseContent,
    errors: [fisErrorValidationException],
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
    errors: [],
  }) as const;

const listTargetAccountConfigurationsOperation = () =>
  ({
    name: "ListTargetAccountConfigurations",
    method: "GET",
    path: "/experimentTemplates/:experimentTemplateId/targetAccountConfigurations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTargetAccountConfigurationsRequest.mapFields(
        FxStruct_pick(["experimentTemplateId"]),
      ),
      query: Schemas_ListTargetAccountConfigurationsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListTargetAccountConfigurationsRequest,
    output: Schemas_ListTargetAccountConfigurationsResponseContent,
    errors: [fisErrorResourceNotFoundException, fisErrorValidationException],
  }) as const;

const listTargetResourceTypesOperation = () =>
  ({
    name: "ListTargetResourceTypes",
    method: "GET",
    path: "/targetResourceTypes",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTargetResourceTypesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListTargetResourceTypesRequest,
    output: Schemas_ListTargetResourceTypesResponseContent,
    errors: [fisErrorValidationException],
  }) as const;

const startExperimentOperation = () =>
  ({
    name: "StartExperiment",
    method: "POST",
    path: "/experiments",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartExperimentRequest.mapFields(
        FxStruct_pick([
          "experimentOptions",
          "clientToken",
          "experimentTemplateId",
          "tags",
        ]),
      ),
    },
    input: Schemas_StartExperimentRequest,
    output: Schemas_StartExperimentResponseContent,
    errors: [
      fisErrorConflictException,
      fisErrorResourceNotFoundException,
      fisErrorServiceQuotaExceededException,
      fisErrorValidationException,
    ],
  }) as const;

const stopExperimentOperation = () =>
  ({
    name: "StopExperiment",
    method: "DELETE",
    path: "/experiments/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopExperimentRequest.mapFields(FxStruct_pick(["id"])),
    },
    input: Schemas_StopExperimentRequest,
    output: Schemas_StopExperimentResponseContent,
    errors: [fisErrorResourceNotFoundException, fisErrorValidationException],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [],
  }) as const;

const updateExperimentTemplateOperation = () =>
  ({
    name: "UpdateExperimentTemplate",
    method: "PATCH",
    path: "/experimentTemplates/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateExperimentTemplateRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      payload: Schemas_UpdateExperimentTemplateRequest.mapFields(
        FxStruct_pick([
          "stopConditions",
          "experimentReportConfiguration",
          "experimentOptions",
          "roleArn",
          "description",
          "logConfiguration",
          "targets",
          "actions",
        ]),
      ),
    },
    input: Schemas_UpdateExperimentTemplateRequest,
    output: Schemas_UpdateExperimentTemplateResponseContent,
    errors: [
      fisErrorResourceNotFoundException,
      fisErrorServiceQuotaExceededException,
      fisErrorValidationException,
    ],
  }) as const;

const updateSafetyLeverStateOperation = () =>
  ({
    name: "UpdateSafetyLeverState",
    method: "PATCH",
    path: "/safetyLevers/:id/state",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSafetyLeverStateRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      payload: Schemas_UpdateSafetyLeverStateRequest.mapFields(
        FxStruct_pick(["state"]),
      ),
    },
    input: Schemas_UpdateSafetyLeverStateRequest,
    output: Schemas_UpdateSafetyLeverStateResponseContent,
    errors: [
      fisErrorConflictException,
      fisErrorResourceNotFoundException,
      fisErrorValidationException,
    ],
  }) as const;

const updateTargetAccountConfigurationOperation = () =>
  ({
    name: "UpdateTargetAccountConfiguration",
    method: "PATCH",
    path: "/experimentTemplates/:experimentTemplateId/targetAccountConfigurations/:accountId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateTargetAccountConfigurationRequest.mapFields(
        FxStruct_pick(["accountId", "experimentTemplateId"]),
      ),
      payload: Schemas_UpdateTargetAccountConfigurationRequest.mapFields(
        FxStruct_pick(["roleArn", "description"]),
      ),
    },
    input: Schemas_UpdateTargetAccountConfigurationRequest,
    output: Schemas_UpdateTargetAccountConfigurationResponseContent,
    errors: [fisErrorResourceNotFoundException, fisErrorValidationException],
  }) as const;

/** Creates an experiment template. */
export const makeCreateExperimentTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fisService)(createExperimentTemplateOperation()),
  );

/** Creates a target account configuration for the experiment template. A target account configuration is required when accountTargeting of experimentOptions is set to multi-account. For more information, see experiment options in the Fault Injection Service User Guide. */
export const makeCreateTargetAccountConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fisService)(createTargetAccountConfigurationOperation()),
  );

/** Deletes the specified experiment template. */
export const makeDeleteExperimentTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fisService)(deleteExperimentTemplateOperation()),
  );

/** Deletes the specified target account configuration of the experiment template. */
export const makeDeleteTargetAccountConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fisService)(deleteTargetAccountConfigurationOperation()),
  );

/** Gets information about the specified FIS action. */
export const makeGetAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fisService)(getActionOperation()),
  );

/** Gets information about the specified experiment. */
export const makeGetExperiment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fisService)(getExperimentOperation()),
  );

/** Gets information about the specified target account configuration of the experiment. */
export const makeGetExperimentTargetAccountConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fisService)(
      getExperimentTargetAccountConfigurationOperation(),
    ),
  );

/** Gets information about the specified experiment template. */
export const makeGetExperimentTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fisService)(getExperimentTemplateOperation()),
  );

/** Gets information about the specified safety lever. */
export const makeGetSafetyLever = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fisService)(getSafetyLeverOperation()),
  );

/** Gets information about the specified target account configuration of the experiment template. */
export const makeGetTargetAccountConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fisService)(getTargetAccountConfigurationOperation()),
  );

/** Gets information about the specified resource type. */
export const makeGetTargetResourceType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fisService)(getTargetResourceTypeOperation()),
  );

/** Lists the available FIS actions. This call returns one page. Use listActionsPages to read subsequent pages. */
export const makeListActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fisService)(listActionsOperation()),
  );

/** Lists the resolved targets information of the specified experiment. This call returns one page. Use listExperimentResolvedTargetsPages to read subsequent pages. */
export const makeListExperimentResolvedTargets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fisService)(listExperimentResolvedTargetsOperation()),
  );

/** Lists the target account configurations of the specified experiment. */
export const makeListExperimentTargetAccountConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fisService)(
      listExperimentTargetAccountConfigurationsOperation(),
    ),
  );

/** Lists your experiment templates. This call returns one page. Use listExperimentTemplatesPages to read subsequent pages. */
export const makeListExperimentTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fisService)(listExperimentTemplatesOperation()),
  );

/** Lists your experiments. This call returns one page. Use listExperimentsPages to read subsequent pages. */
export const makeListExperiments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fisService)(listExperimentsOperation()),
  );

/** Lists the tags for the specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fisService)(listTagsForResourceOperation()),
  );

/** Lists the target account configurations of the specified experiment template. This call returns one page. Use listTargetAccountConfigurationsPages to read subsequent pages. */
export const makeListTargetAccountConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fisService)(listTargetAccountConfigurationsOperation()),
  );

/** Lists the target resource types. This call returns one page. Use listTargetResourceTypesPages to read subsequent pages. */
export const makeListTargetResourceTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fisService)(listTargetResourceTypesOperation()),
  );

/** Starts running an experiment from the specified experiment template. */
export const makeStartExperiment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fisService)(startExperimentOperation()),
  );

/** Stops the specified experiment. */
export const makeStopExperiment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fisService)(stopExperimentOperation()),
  );

/** Applies the specified tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fisService)(tagResourceOperation()),
  );

/** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fisService)(untagResourceOperation()),
  );

/** Updates the specified experiment template. */
export const makeUpdateExperimentTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fisService)(updateExperimentTemplateOperation()),
  );

/** Updates the specified safety lever state. */
export const makeUpdateSafetyLeverState = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fisService)(updateSafetyLeverStateOperation()),
  );

/** Updates the target account configuration for the specified experiment template. */
export const makeUpdateTargetAccountConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fisService)(updateTargetAccountConfigurationOperation()),
  );

/** The makeFisClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeFisClient = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(fisService);
  const bindOperationPages = aws.bindOperationPages(fisService);
  const listActionsOperationDefinition = listActionsOperation();
  const listExperimentResolvedTargetsOperationDefinition =
    listExperimentResolvedTargetsOperation();
  const listExperimentTemplatesOperationDefinition =
    listExperimentTemplatesOperation();
  const listExperimentsOperationDefinition = listExperimentsOperation();
  const listTargetAccountConfigurationsOperationDefinition =
    listTargetAccountConfigurationsOperation();
  const listTargetResourceTypesOperationDefinition =
    listTargetResourceTypesOperation();
  return {
    /** Creates an experiment template. */
    createExperimentTemplate: bindOperation(
      createExperimentTemplateOperation(),
    ),
    /** Creates a target account configuration for the experiment template. A target account configuration is required when accountTargeting of experimentOptions is set to multi-account. For more information, see experiment options in the Fault Injection Service User Guide. */
    createTargetAccountConfiguration: bindOperation(
      createTargetAccountConfigurationOperation(),
    ),
    /** Deletes the specified experiment template. */
    deleteExperimentTemplate: bindOperation(
      deleteExperimentTemplateOperation(),
    ),
    /** Deletes the specified target account configuration of the experiment template. */
    deleteTargetAccountConfiguration: bindOperation(
      deleteTargetAccountConfigurationOperation(),
    ),
    /** Gets information about the specified FIS action. */
    getAction: bindOperation(getActionOperation()),
    /** Gets information about the specified experiment. */
    getExperiment: bindOperation(getExperimentOperation()),
    /** Gets information about the specified target account configuration of the experiment. */
    getExperimentTargetAccountConfiguration: bindOperation(
      getExperimentTargetAccountConfigurationOperation(),
    ),
    /** Gets information about the specified experiment template. */
    getExperimentTemplate: bindOperation(getExperimentTemplateOperation()),
    /** Gets information about the specified safety lever. */
    getSafetyLever: bindOperation(getSafetyLeverOperation()),
    /** Gets information about the specified target account configuration of the experiment template. */
    getTargetAccountConfiguration: bindOperation(
      getTargetAccountConfigurationOperation(),
    ),
    /** Gets information about the specified resource type. */
    getTargetResourceType: bindOperation(getTargetResourceTypeOperation()),
    /** Lists the available FIS actions. This call returns one page. Use listActionsPages to read subsequent pages. */
    listActions: bindOperation(listActionsOperationDefinition),
    /** Lists the resolved targets information of the specified experiment. This call returns one page. Use listExperimentResolvedTargetsPages to read subsequent pages. */
    listExperimentResolvedTargets: bindOperation(
      listExperimentResolvedTargetsOperationDefinition,
    ),
    /** Lists the target account configurations of the specified experiment. */
    listExperimentTargetAccountConfigurations: bindOperation(
      listExperimentTargetAccountConfigurationsOperation(),
    ),
    /** Lists your experiment templates. This call returns one page. Use listExperimentTemplatesPages to read subsequent pages. */
    listExperimentTemplates: bindOperation(
      listExperimentTemplatesOperationDefinition,
    ),
    /** Lists your experiments. This call returns one page. Use listExperimentsPages to read subsequent pages. */
    listExperiments: bindOperation(listExperimentsOperationDefinition),
    /** Lists the tags for the specified resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Lists the target account configurations of the specified experiment template. This call returns one page. Use listTargetAccountConfigurationsPages to read subsequent pages. */
    listTargetAccountConfigurations: bindOperation(
      listTargetAccountConfigurationsOperationDefinition,
    ),
    /** Lists the target resource types. This call returns one page. Use listTargetResourceTypesPages to read subsequent pages. */
    listTargetResourceTypes: bindOperation(
      listTargetResourceTypesOperationDefinition,
    ),
    /** Starts running an experiment from the specified experiment template. */
    startExperiment: bindOperation(startExperimentOperation()),
    /** Stops the specified experiment. */
    stopExperiment: bindOperation(stopExperimentOperation()),
    /** Applies the specified tags to the specified resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates the specified experiment template. */
    updateExperimentTemplate: bindOperation(
      updateExperimentTemplateOperation(),
    ),
    /** Updates the specified safety lever state. */
    updateSafetyLeverState: bindOperation(updateSafetyLeverStateOperation()),
    /** Updates the target account configuration for the specified experiment template. */
    updateTargetAccountConfiguration: bindOperation(
      updateTargetAccountConfigurationOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listActionsPages: bindOperationPages(listActionsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listExperimentResolvedTargetsPages: bindOperationPages(
      listExperimentResolvedTargetsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listExperimentTemplatesPages: bindOperationPages(
      listExperimentTemplatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listExperimentsPages: bindOperationPages(
      listExperimentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTargetAccountConfigurationsPages: bindOperationPages(
      listTargetAccountConfigurationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTargetResourceTypesPages: bindOperationPages(
      listTargetResourceTypesOperationDefinition,
    ),
  };
});
