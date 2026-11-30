import { AwsClient } from "@nomoss/aws";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import {
  BadRequestException,
  ConflictException,
  CreateApiRequest,
  CreateApiResponseContent,
  CreateIntegrationRequest,
  CreateIntegrationResponseContent,
  CreateModelRequest,
  CreateModelResponseContent,
  CreateRouteRequest,
  CreateRouteResponseContent,
  CreateStageRequest,
  CreateStageResponseContent,
  DeleteApiRequest,
  DeleteIntegrationRequest,
  DeleteModelRequest,
  DeleteRouteRequest,
  DeleteStageRequest,
  GetApiRequest,
  GetApiResponseContent,
  GetIntegrationRequest,
  GetIntegrationResponseContent,
  GetModelRequest,
  GetModelResponseContent,
  GetRouteRequest,
  GetRouteResponseContent,
  GetStageRequest,
  GetStageResponseContent,
  NotFoundException,
  TooManyRequestsException,
  UpdateApiRequest,
  UpdateApiResponseContent,
  UpdateIntegrationRequest,
  UpdateIntegrationResponseContent,
  UpdateModelRequest,
  UpdateModelResponseContent,
  UpdateRouteRequest,
  UpdateRouteResponseContent,
  UpdateStageRequest,
  UpdateStageResponseContent,
} from "./schemas.js";

export const apiGatewayV2Service: AwsServiceDefinition = {
  service: "com.amazonaws.apigatewayv2#ApiGatewayV2",
  version: "2018-11-29",
  protocol: "restJson1",
  signingName: "apigateway",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://apigateway.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://apigateway.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://apigateway.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://apigateway.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://apigateway.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://apigateway.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://apigateway-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://apigateway-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://apigateway-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://apigateway-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://apigateway-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://apigateway-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://apigateway.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://apigateway.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://apigateway.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://apigateway.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://apigateway.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://apigateway.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://apigateway-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://apigateway-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://apigateway-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://apigateway-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://apigateway-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://apigateway-fips.{region}.api.amazonwebservices.eu",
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

const apiGatewayV2Errors = {
  BadRequestException: {
    name: "BadRequestException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: BadRequestException,
  },
  ConflictException: {
    name: "ConflictException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ConflictException,
  },
  NotFoundException: {
    name: "NotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: NotFoundException,
  },
  TooManyRequestsException: {
    name: "TooManyRequestsException",
    fault: "client",
    httpStatus: 429,
    retryable: null,
    schema: TooManyRequestsException,
  },
};

const createApiOperation = {
  name: "CreateApi",
  method: "POST",
  path: "/v2/apis",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 201,
    body: true,
  },
  requestFields: {
    payload: CreateApiRequest.mapFields(
      Fx.Struct.pick([
        "ipAddressType",
        "routeSelectionExpression",
        "description",
        "disableExecuteApiEndpoint",
        "disableSchemaValidation",
        "name",
        "target",
        "corsConfiguration",
        "credentialsArn",
        "version",
        "protocolType",
        "routeKey",
        "tags",
        "apiKeySelectionExpression",
      ]),
    ),
  },
  input: CreateApiRequest,
  output: CreateApiResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const createIntegrationOperation = {
  name: "CreateIntegration",
  method: "POST",
  path: "/v2/apis/:ApiId/integrations",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 201,
    body: true,
  },
  requestFields: {
    params: CreateIntegrationRequest.mapFields(Fx.Struct.pick(["ApiId"])),
    payload: CreateIntegrationRequest.mapFields(
      Fx.Struct.pick([
        "description",
        "templateSelectionExpression",
        "connectionType",
        "responseParameters",
        "integrationMethod",
        "passthroughBehavior",
        "requestParameters",
        "connectionId",
        "integrationUri",
        "payloadFormatVersion",
        "credentialsArn",
        "requestTemplates",
        "timeoutInMillis",
        "tlsConfig",
        "contentHandlingStrategy",
        "integrationSubtype",
        "integrationType",
      ]),
    ),
  },
  input: CreateIntegrationRequest,
  output: CreateIntegrationResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const createModelOperation = {
  name: "CreateModel",
  method: "POST",
  path: "/v2/apis/:ApiId/models",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 201,
    body: true,
  },
  requestFields: {
    params: CreateModelRequest.mapFields(Fx.Struct.pick(["ApiId"])),
    payload: CreateModelRequest.mapFields(
      Fx.Struct.pick(["description", "contentType", "schema", "name"]),
    ),
  },
  input: CreateModelRequest,
  output: CreateModelResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const createRouteOperation = {
  name: "CreateRoute",
  method: "POST",
  path: "/v2/apis/:ApiId/routes",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 201,
    body: true,
  },
  requestFields: {
    params: CreateRouteRequest.mapFields(Fx.Struct.pick(["ApiId"])),
    payload: CreateRouteRequest.mapFields(
      Fx.Struct.pick([
        "target",
        "routeResponseSelectionExpression",
        "authorizerId",
        "operationName",
        "requestModels",
        "apiKeyRequired",
        "authorizationScopes",
        "routeKey",
        "authorizationType",
        "modelSelectionExpression",
        "requestParameters",
      ]),
    ),
  },
  input: CreateRouteRequest,
  output: CreateRouteResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const createStageOperation = {
  name: "CreateStage",
  method: "POST",
  path: "/v2/apis/:ApiId/stages",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 201,
    body: true,
  },
  requestFields: {
    params: CreateStageRequest.mapFields(Fx.Struct.pick(["ApiId"])),
    payload: CreateStageRequest.mapFields(
      Fx.Struct.pick([
        "clientCertificateId",
        "deploymentId",
        "accessLogSettings",
        "autoDeploy",
        "description",
        "routeSettings",
        "stageName",
        "stageVariables",
        "defaultRouteSettings",
        "tags",
      ]),
    ),
  },
  input: CreateStageRequest,
  output: CreateStageResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deleteApiOperation = {
  name: "DeleteApi",
  method: "DELETE",
  path: "/v2/apis/:ApiId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: false,
  },
  requestFields: {
    params: DeleteApiRequest.mapFields(Fx.Struct.pick(["ApiId"])),
  },
  input: DeleteApiRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deleteIntegrationOperation = {
  name: "DeleteIntegration",
  method: "DELETE",
  path: "/v2/apis/:ApiId/integrations/:IntegrationId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: false,
  },
  requestFields: {
    params: DeleteIntegrationRequest.mapFields(
      Fx.Struct.pick(["IntegrationId", "ApiId"]),
    ),
  },
  input: DeleteIntegrationRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deleteModelOperation = {
  name: "DeleteModel",
  method: "DELETE",
  path: "/v2/apis/:ApiId/models/:ModelId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: false,
  },
  requestFields: {
    params: DeleteModelRequest.mapFields(Fx.Struct.pick(["ApiId", "ModelId"])),
  },
  input: DeleteModelRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deleteRouteOperation = {
  name: "DeleteRoute",
  method: "DELETE",
  path: "/v2/apis/:ApiId/routes/:RouteId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: false,
  },
  requestFields: {
    params: DeleteRouteRequest.mapFields(Fx.Struct.pick(["RouteId", "ApiId"])),
  },
  input: DeleteRouteRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deleteStageOperation = {
  name: "DeleteStage",
  method: "DELETE",
  path: "/v2/apis/:ApiId/stages/:StageName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 204,
    body: false,
  },
  requestFields: {
    params: DeleteStageRequest.mapFields(
      Fx.Struct.pick(["StageName", "ApiId"]),
    ),
  },
  input: DeleteStageRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getApiOperation = {
  name: "GetApi",
  method: "GET",
  path: "/v2/apis/:ApiId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetApiRequest.mapFields(Fx.Struct.pick(["ApiId"])),
  },
  input: GetApiRequest,
  output: GetApiResponseContent,
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getIntegrationOperation = {
  name: "GetIntegration",
  method: "GET",
  path: "/v2/apis/:ApiId/integrations/:IntegrationId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetIntegrationRequest.mapFields(
      Fx.Struct.pick(["IntegrationId", "ApiId"]),
    ),
  },
  input: GetIntegrationRequest,
  output: GetIntegrationResponseContent,
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getModelOperation = {
  name: "GetModel",
  method: "GET",
  path: "/v2/apis/:ApiId/models/:ModelId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetModelRequest.mapFields(Fx.Struct.pick(["ApiId", "ModelId"])),
  },
  input: GetModelRequest,
  output: GetModelResponseContent,
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getRouteOperation = {
  name: "GetRoute",
  method: "GET",
  path: "/v2/apis/:ApiId/routes/:RouteId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetRouteRequest.mapFields(Fx.Struct.pick(["RouteId", "ApiId"])),
  },
  input: GetRouteRequest,
  output: GetRouteResponseContent,
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getStageOperation = {
  name: "GetStage",
  method: "GET",
  path: "/v2/apis/:ApiId/stages/:StageName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: GetStageRequest.mapFields(Fx.Struct.pick(["StageName", "ApiId"])),
  },
  input: GetStageRequest,
  output: GetStageResponseContent,
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const updateApiOperation = {
  name: "UpdateApi",
  method: "PATCH",
  path: "/v2/apis/:ApiId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateApiRequest.mapFields(Fx.Struct.pick(["ApiId"])),
    payload: UpdateApiRequest.mapFields(
      Fx.Struct.pick([
        "ipAddressType",
        "routeSelectionExpression",
        "description",
        "disableExecuteApiEndpoint",
        "disableSchemaValidation",
        "name",
        "target",
        "corsConfiguration",
        "credentialsArn",
        "version",
        "routeKey",
        "apiKeySelectionExpression",
      ]),
    ),
  },
  input: UpdateApiRequest,
  output: UpdateApiResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const updateIntegrationOperation = {
  name: "UpdateIntegration",
  method: "PATCH",
  path: "/v2/apis/:ApiId/integrations/:IntegrationId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateIntegrationRequest.mapFields(
      Fx.Struct.pick(["IntegrationId", "ApiId"]),
    ),
    payload: UpdateIntegrationRequest.mapFields(
      Fx.Struct.pick([
        "description",
        "templateSelectionExpression",
        "connectionType",
        "responseParameters",
        "integrationMethod",
        "passthroughBehavior",
        "requestParameters",
        "connectionId",
        "integrationUri",
        "payloadFormatVersion",
        "credentialsArn",
        "requestTemplates",
        "timeoutInMillis",
        "tlsConfig",
        "contentHandlingStrategy",
        "integrationSubtype",
        "integrationType",
      ]),
    ),
  },
  input: UpdateIntegrationRequest,
  output: UpdateIntegrationResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const updateModelOperation = {
  name: "UpdateModel",
  method: "PATCH",
  path: "/v2/apis/:ApiId/models/:ModelId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 201,
    body: true,
  },
  requestFields: {
    params: UpdateModelRequest.mapFields(Fx.Struct.pick(["ApiId", "ModelId"])),
    payload: UpdateModelRequest.mapFields(
      Fx.Struct.pick(["description", "contentType", "schema", "name"]),
    ),
  },
  input: UpdateModelRequest,
  output: UpdateModelResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const updateRouteOperation = {
  name: "UpdateRoute",
  method: "PATCH",
  path: "/v2/apis/:ApiId/routes/:RouteId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 201,
    body: true,
  },
  requestFields: {
    params: UpdateRouteRequest.mapFields(Fx.Struct.pick(["RouteId", "ApiId"])),
    payload: UpdateRouteRequest.mapFields(
      Fx.Struct.pick([
        "operationName",
        "requestModels",
        "authorizationScopes",
        "requestParameters",
        "target",
        "routeResponseSelectionExpression",
        "authorizerId",
        "apiKeyRequired",
        "routeKey",
        "authorizationType",
        "modelSelectionExpression",
      ]),
    ),
  },
  input: UpdateRouteRequest,
  output: UpdateRouteResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const updateStageOperation = {
  name: "UpdateStage",
  method: "PATCH",
  path: "/v2/apis/:ApiId/stages/:StageName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateStageRequest.mapFields(
      Fx.Struct.pick(["StageName", "ApiId"]),
    ),
    payload: UpdateStageRequest.mapFields(
      Fx.Struct.pick([
        "clientCertificateId",
        "deploymentId",
        "accessLogSettings",
        "autoDeploy",
        "description",
        "routeSettings",
        "stageVariables",
        "defaultRouteSettings",
      ]),
    ),
  },
  input: UpdateStageRequest,
  output: UpdateStageResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

/** The makeApiGatewayV2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeApiGatewayV2Client = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(apiGatewayV2Service);
  return {
    /** Creates an Api resource. */
    createApi: bindOperation(createApiOperation),
    /** Creates an Integration. */
    createIntegration: bindOperation(createIntegrationOperation),
    /** Creates a Model for an API. */
    createModel: bindOperation(createModelOperation),
    /** Creates a Route for an API. */
    createRoute: bindOperation(createRouteOperation),
    /** Creates a Stage for an API. */
    createStage: bindOperation(createStageOperation),
    /** Deletes an Api resource. Success means AWS accepted the request. */
    deleteApi: bindOperation(deleteApiOperation),
    /** Deletes an Integration. Success means AWS accepted the request. */
    deleteIntegration: bindOperation(deleteIntegrationOperation),
    /** Deletes a Model. Success means AWS accepted the request. */
    deleteModel: bindOperation(deleteModelOperation),
    /** Deletes a Route. Success means AWS accepted the request. */
    deleteRoute: bindOperation(deleteRouteOperation),
    /** Deletes a Stage. Success means AWS accepted the request. */
    deleteStage: bindOperation(deleteStageOperation),
    /** Gets an Api resource. */
    getApi: bindOperation(getApiOperation),
    /** Gets an Integration. */
    getIntegration: bindOperation(getIntegrationOperation),
    /** Gets a Model. */
    getModel: bindOperation(getModelOperation),
    /** Gets a Route. */
    getRoute: bindOperation(getRouteOperation),
    /** Gets a Stage. */
    getStage: bindOperation(getStageOperation),
    /** Updates an Api resource. */
    updateApi: bindOperation(updateApiOperation),
    /** Updates an Integration. */
    updateIntegration: bindOperation(updateIntegrationOperation),
    /** Updates a Model. */
    updateModel: bindOperation(updateModelOperation),
    /** Updates a Route. */
    updateRoute: bindOperation(updateRouteOperation),
    /** Updates a Stage. */
    updateStage: bindOperation(updateStageOperation),
  };
});
