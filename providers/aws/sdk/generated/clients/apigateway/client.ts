import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import {
  awsHttpBlobBody,
  awsHttpBlobRequest,
  awsHttpQueryParams,
} from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty, encodeToWithHeaders } from "effect/http-api/HttpApiSchema";
import { encodeKeys, toCodecStringTree } from "effect/Schema";
import { assign, pick, renameKeys } from "effect/Struct";
import {
  BadRequestException,
  ConflictException,
  CreateApiKeyRequest,
  CreateApiKeyResponseContent,
  CreateAuthorizerRequest,
  CreateAuthorizerResponseContent,
  CreateBasePathMappingRequest,
  CreateBasePathMappingResponseContent,
  CreateDeploymentRequest,
  CreateDeploymentResponseContent,
  CreateDocumentationPartRequest,
  CreateDocumentationPartResponseContent,
  CreateDocumentationVersionRequest,
  CreateDocumentationVersionResponseContent,
  CreateDomainNameAccessAssociationRequest,
  CreateDomainNameAccessAssociationResponseContent,
  CreateDomainNameRequest,
  CreateDomainNameResponseContent,
  CreateModelRequest,
  CreateModelResponseContent,
  CreateRequestValidatorRequest,
  CreateRequestValidatorResponseContent,
  CreateResourceRequest,
  CreateResourceResponseContent,
  CreateRestApiRequest,
  CreateRestApiResponseContent,
  CreateStageRequest,
  CreateStageResponseContent,
  CreateUsagePlanKeyRequest,
  CreateUsagePlanKeyResponseContent,
  CreateUsagePlanRequest,
  CreateUsagePlanResponseContent,
  CreateVpcLinkRequest,
  CreateVpcLinkResponseContent,
  DeleteApiKeyRequest,
  DeleteAuthorizerRequest,
  DeleteBasePathMappingRequest,
  DeleteClientCertificateRequest,
  DeleteDeploymentRequest,
  DeleteDocumentationPartRequest,
  DeleteDocumentationVersionRequest,
  DeleteDomainNameAccessAssociationRequest,
  DeleteDomainNameRequest,
  DeleteGatewayResponseRequest,
  DeleteIntegrationRequest,
  DeleteIntegrationResponseRequest,
  DeleteMethodRequest,
  DeleteMethodResponseRequest,
  DeleteModelRequest,
  DeleteRequestValidatorRequest,
  DeleteResourceRequest,
  DeleteRestApiRequest,
  DeleteStageRequest,
  DeleteUsagePlanKeyRequest,
  DeleteUsagePlanRequest,
  DeleteVpcLinkRequest,
  ExportResponse,
  FlushStageAuthorizersCacheRequest,
  FlushStageCacheRequest,
  GenerateClientCertificateRequest,
  GenerateClientCertificateResponseContent,
  GetAccountRequest,
  GetAccountResponseContent,
  GetApiKeyRequest,
  GetApiKeyResponseContent,
  GetApiKeysRequest,
  GetApiKeysResponseContent,
  GetAuthorizerRequest,
  GetAuthorizerResponseContent,
  GetAuthorizersRequest,
  GetAuthorizersResponseContent,
  GetBasePathMappingRequest,
  GetBasePathMappingResponseContent,
  GetBasePathMappingsRequest,
  GetBasePathMappingsResponseContent,
  GetClientCertificateRequest,
  GetClientCertificateResponseContent,
  GetClientCertificatesRequest,
  GetClientCertificatesResponseContent,
  GetDeploymentRequest,
  GetDeploymentResponseContent,
  GetDeploymentsRequest,
  GetDeploymentsResponseContent,
  GetDocumentationPartRequest,
  GetDocumentationPartResponseContent,
  GetDocumentationPartsRequest,
  GetDocumentationPartsResponseContent,
  GetDocumentationVersionRequest,
  GetDocumentationVersionResponseContent,
  GetDocumentationVersionsRequest,
  GetDocumentationVersionsResponseContent,
  GetDomainNameAccessAssociationsRequest,
  GetDomainNameAccessAssociationsResponseContent,
  GetDomainNameRequest,
  GetDomainNameResponseContent,
  GetDomainNamesRequest,
  GetDomainNamesResponseContent,
  GetExportRequest,
  GetGatewayResponseRequest,
  GetGatewayResponseResponseContent,
  GetGatewayResponsesRequest,
  GetGatewayResponsesResponseContent,
  GetIntegrationRequest,
  GetIntegrationResponseContent,
  GetIntegrationResponseRequest,
  GetIntegrationResponseResponseContent,
  GetMethodRequest,
  GetMethodResponseContent,
  GetMethodResponseRequest,
  GetMethodResponseResponseContent,
  GetModelRequest,
  GetModelResponseContent,
  GetModelsRequest,
  GetModelsResponseContent,
  GetModelTemplateRequest,
  GetModelTemplateResponseContent,
  GetRequestValidatorRequest,
  GetRequestValidatorResponseContent,
  GetRequestValidatorsRequest,
  GetRequestValidatorsResponseContent,
  GetResourceRequest,
  GetResourceResponseContent,
  GetResourcesRequest,
  GetResourcesResponseContent,
  GetRestApiRequest,
  GetRestApiResponseContent,
  GetRestApisRequest,
  GetRestApisResponseContent,
  GetSdkRequest,
  GetSdkTypeRequest,
  GetSdkTypeResponseContent,
  GetSdkTypesRequest,
  GetSdkTypesResponseContent,
  GetStageRequest,
  GetStageResponseContent,
  GetStagesRequest,
  GetStagesResponseContent,
  GetTagsRequest,
  GetTagsResponseContent,
  GetUsagePlanKeyRequest,
  GetUsagePlanKeyResponseContent,
  GetUsagePlanKeysRequest,
  GetUsagePlanKeysResponseContent,
  GetUsagePlanRequest,
  GetUsagePlanResponseContent,
  GetUsagePlansRequest,
  GetUsagePlansResponseContent,
  GetUsageRequest,
  GetUsageResponseContent,
  GetVpcLinkRequest,
  GetVpcLinkResponseContent,
  GetVpcLinksRequest,
  GetVpcLinksResponseContent,
  ImportApiKeysRequest,
  ImportApiKeysResponseContent,
  ImportDocumentationPartsRequest,
  ImportDocumentationPartsResponseContent,
  ImportRestApiRequest,
  ImportRestApiResponseContent,
  LimitExceededException,
  NotFoundException,
  PutGatewayResponseRequest,
  PutGatewayResponseResponseContent,
  PutIntegrationRequest,
  PutIntegrationResponseContent,
  PutIntegrationResponseRequest,
  PutIntegrationResponseResponseContent,
  PutMethodRequest,
  PutMethodResponseContent,
  PutMethodResponseRequest,
  PutMethodResponseResponseContent,
  PutRestApiRequest,
  PutRestApiResponseContent,
  RejectDomainNameAccessAssociationRequest,
  SdkResponse,
  ServiceUnavailableException,
  TagResourceRequest,
  TestInvokeAuthorizerRequest,
  TestInvokeAuthorizerResponseContent,
  TestInvokeMethodRequest,
  TestInvokeMethodResponseContent,
  TooManyRequestsException,
  UnauthorizedException,
  UntagResourceRequest,
  UpdateAccountRequest,
  UpdateAccountResponseContent,
  UpdateApiKeyRequest,
  UpdateApiKeyResponseContent,
  UpdateAuthorizerRequest,
  UpdateAuthorizerResponseContent,
  UpdateBasePathMappingRequest,
  UpdateBasePathMappingResponseContent,
  UpdateClientCertificateRequest,
  UpdateClientCertificateResponseContent,
  UpdateDeploymentRequest,
  UpdateDeploymentResponseContent,
  UpdateDocumentationPartRequest,
  UpdateDocumentationPartResponseContent,
  UpdateDocumentationVersionRequest,
  UpdateDocumentationVersionResponseContent,
  UpdateDomainNameRequest,
  UpdateDomainNameResponseContent,
  UpdateGatewayResponseRequest,
  UpdateGatewayResponseResponseContent,
  UpdateIntegrationRequest,
  UpdateIntegrationResponseContent,
  UpdateIntegrationResponseRequest,
  UpdateIntegrationResponseResponseContent,
  UpdateMethodRequest,
  UpdateMethodResponseContent,
  UpdateMethodResponseRequest,
  UpdateMethodResponseResponseContent,
  UpdateModelRequest,
  UpdateModelResponseContent,
  UpdateRequestValidatorRequest,
  UpdateRequestValidatorResponseContent,
  UpdateResourceRequest,
  UpdateResourceResponseContent,
  UpdateRestApiRequest,
  UpdateRestApiResponseContent,
  UpdateStageRequest,
  UpdateStageResponseContent,
  UpdateUsagePlanRequest,
  UpdateUsagePlanResponseContent,
  UpdateUsageRequest,
  UpdateUsageResponseContent,
  UpdateVpcLinkRequest,
  UpdateVpcLinkResponseContent,
} from "./schemas.js";

export const apiGatewayService: AwsServiceDefinition = {
  service: "com.amazonaws.apigateway#BackplaneControlService",
  version: "2015-07-09",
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

const apiGatewayErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: BadRequestException,
};

const apiGatewayErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const apiGatewayErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const apiGatewayErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: NotFoundException,
};

const apiGatewayErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: TooManyRequestsException,
};

const apiGatewayErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: UnauthorizedException,
};

const apiGatewayErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: ServiceUnavailableException,
};

const createApiKeyOperation = () =>
  ({
    name: "CreateApiKey",
    method: "POST",
    path: "/apikeys",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateApiKeyRequest.mapFields(
        pick([
          "generateDistinctId",
          "name",
          "customerId",
          "description",
          "stageKeys",
          "value",
          "enabled",
          "tags",
        ]),
      ),
    },
    input: CreateApiKeyRequest,
    output: CreateApiKeyResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const createAuthorizerOperation = () =>
  ({
    name: "CreateAuthorizer",
    method: "POST",
    path: "/restapis/:restApiId/authorizers",
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateAuthorizerRequest.mapFields(pick(["restApiId"])),
      payload: CreateAuthorizerRequest.mapFields(
        pick([
          "identitySource",
          "identityValidationExpression",
          "authorizerUri",
          "authorizerCredentials",
          "authorizerResultTtlInSeconds",
          "name",
          "jwtConfiguration",
          "providerARNs",
          "type",
          "authType",
        ]),
      ),
    },
    input: CreateAuthorizerRequest,
    output: CreateAuthorizerResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const createBasePathMappingOperation = () =>
  ({
    name: "CreateBasePathMapping",
    method: "POST",
    path: "/domainnames/:domainName/basepathmappings",
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateBasePathMappingRequest.mapFields(pick(["domainName"])),
      query: CreateBasePathMappingRequest.mapFields(pick(["domainNameId"])),
      payload: CreateBasePathMappingRequest.mapFields(
        pick(["basePath", "stage", "restApiId"]),
      ),
    },
    input: CreateBasePathMappingRequest,
    output: CreateBasePathMappingResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const createDeploymentOperation = () =>
  ({
    name: "CreateDeployment",
    method: "POST",
    path: "/restapis/:restApiId/deployments",
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateDeploymentRequest.mapFields(pick(["restApiId"])),
      payload: CreateDeploymentRequest.mapFields(
        pick([
          "variables",
          "stageName",
          "stageDescription",
          "description",
          "cacheClusterSize",
          "canarySettings",
          "cacheClusterEnabled",
          "tracingEnabled",
        ]),
      ),
    },
    input: CreateDeploymentRequest,
    output: CreateDeploymentResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorServiceUnavailableException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const createDocumentationPartOperation = () =>
  ({
    name: "CreateDocumentationPart",
    method: "POST",
    path: "/restapis/:restApiId/documentation/parts",
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateDocumentationPartRequest.mapFields(pick(["restApiId"])),
      payload: CreateDocumentationPartRequest.mapFields(
        pick(["location", "properties"]),
      ),
    },
    input: CreateDocumentationPartRequest,
    output: CreateDocumentationPartResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const createDocumentationVersionOperation = () =>
  ({
    name: "CreateDocumentationVersion",
    method: "POST",
    path: "/restapis/:restApiId/documentation/versions",
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateDocumentationVersionRequest.mapFields(pick(["restApiId"])),
      payload: CreateDocumentationVersionRequest.mapFields(
        pick(["stageName", "documentationVersion", "description"]),
      ),
    },
    input: CreateDocumentationVersionRequest,
    output: CreateDocumentationVersionResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const createDomainNameOperation = () =>
  ({
    name: "CreateDomainName",
    method: "POST",
    path: "/domainnames",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateDomainNameRequest.mapFields(
        pick([
          "endpointAccessMode",
          "certificateChain",
          "certificateName",
          "securityPolicy",
          "tags",
          "certificateArn",
          "certificatePrivateKey",
          "regionalCertificateArn",
          "domainName",
          "endpointConfiguration",
          "ownershipVerificationCertificateArn",
          "regionalCertificateName",
          "routingMode",
          "mutualTlsAuthentication",
          "certificateBody",
          "policy",
        ]),
      ),
    },
    input: CreateDomainNameRequest,
    output: CreateDomainNameResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const createDomainNameAccessAssociationOperation = () =>
  ({
    name: "CreateDomainNameAccessAssociation",
    method: "POST",
    path: "/domainnameaccessassociations",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateDomainNameAccessAssociationRequest.mapFields(
        pick([
          "accessAssociationSourceType",
          "domainNameArn",
          "accessAssociationSource",
          "tags",
        ]),
      ),
    },
    input: CreateDomainNameAccessAssociationRequest,
    output: CreateDomainNameAccessAssociationResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const createModelOperation = () =>
  ({
    name: "CreateModel",
    method: "POST",
    path: "/restapis/:restApiId/models",
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateModelRequest.mapFields(pick(["restApiId"])),
      payload: CreateModelRequest.mapFields(
        pick(["schema", "name", "description", "contentType"]),
      ),
    },
    input: CreateModelRequest,
    output: CreateModelResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const createRequestValidatorOperation = () =>
  ({
    name: "CreateRequestValidator",
    method: "POST",
    path: "/restapis/:restApiId/requestvalidators",
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateRequestValidatorRequest.mapFields(pick(["restApiId"])),
      payload: CreateRequestValidatorRequest.mapFields(
        pick(["validateRequestBody", "name", "validateRequestParameters"]),
      ),
    },
    input: CreateRequestValidatorRequest,
    output: CreateRequestValidatorResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const createResourceOperation = () =>
  ({
    name: "CreateResource",
    method: "POST",
    path: "/restapis/:restApiId/resources/:parentId",
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateResourceRequest.mapFields(pick(["restApiId", "parentId"])),
      payload: CreateResourceRequest.mapFields(pick(["pathPart"])),
    },
    input: CreateResourceRequest,
    output: CreateResourceResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const createRestApiOperation = () =>
  ({
    name: "CreateRestApi",
    method: "POST",
    path: "/restapis",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateRestApiRequest.mapFields(
        pick([
          "binaryMediaTypes",
          "endpointAccessMode",
          "apiKeySource",
          "cloneFrom",
          "minimumCompressionSize",
          "description",
          "securityPolicy",
          "version",
          "tags",
          "disableExecuteApiEndpoint",
          "name",
          "endpointConfiguration",
          "policy",
        ]),
      ),
    },
    input: CreateRestApiRequest,
    output: CreateRestApiResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const createStageOperation = () =>
  ({
    name: "CreateStage",
    method: "POST",
    path: "/restapis/:restApiId/stages",
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateStageRequest.mapFields(pick(["restApiId"])),
      payload: CreateStageRequest.mapFields(
        pick([
          "variables",
          "stageName",
          "documentationVersion",
          "deploymentId",
          "description",
          "cacheClusterSize",
          "canarySettings",
          "cacheClusterEnabled",
          "tracingEnabled",
          "tags",
        ]),
      ),
    },
    input: CreateStageRequest,
    output: CreateStageResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const createUsagePlanOperation = () =>
  ({
    name: "CreateUsagePlan",
    method: "POST",
    path: "/usageplans",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: CreateUsagePlanRequest.mapFields(
        pick(["throttle", "quota", "name", "description", "apiStages", "tags"]),
      ),
    },
    input: CreateUsagePlanRequest,
    output: CreateUsagePlanResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const createUsagePlanKeyOperation = () =>
  ({
    name: "CreateUsagePlanKey",
    method: "POST",
    path: "/usageplans/:usagePlanId/keys",
    rest: {
      status: 201,
    },
    requestFields: {
      params: CreateUsagePlanKeyRequest.mapFields(pick(["usagePlanId"])),
      payload: CreateUsagePlanKeyRequest.mapFields(pick(["keyId", "keyType"])),
    },
    input: CreateUsagePlanKeyRequest,
    output: CreateUsagePlanKeyResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const createVpcLinkOperation = () =>
  ({
    name: "CreateVpcLink",
    method: "POST",
    path: "/vpclinks",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: CreateVpcLinkRequest.mapFields(
        pick(["name", "description", "targetArns", "tags"]),
      ),
    },
    input: CreateVpcLinkRequest,
    output: CreateVpcLinkResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const deleteApiKeyOperation = () =>
  ({
    name: "DeleteApiKey",
    method: "DELETE",
    path: "/apikeys/:apiKey",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteApiKeyRequest.mapFields(pick(["apiKey"])),
    },
    input: DeleteApiKeyRequest,
    output: Empty(202),
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const deleteAuthorizerOperation = () =>
  ({
    name: "DeleteAuthorizer",
    method: "DELETE",
    path: "/restapis/:restApiId/authorizers/:authorizerId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteAuthorizerRequest.mapFields(
        pick(["authorizerId", "restApiId"]),
      ),
    },
    input: DeleteAuthorizerRequest,
    output: Empty(202),
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const deleteBasePathMappingOperation = () =>
  ({
    name: "DeleteBasePathMapping",
    method: "DELETE",
    path: "/domainnames/:domainName/basepathmappings/:basePath",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteBasePathMappingRequest.mapFields(
        pick(["basePath", "domainName"]),
      ),
      query: DeleteBasePathMappingRequest.mapFields(pick(["domainNameId"])),
    },
    input: DeleteBasePathMappingRequest,
    output: Empty(202),
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const deleteClientCertificateOperation = () =>
  ({
    name: "DeleteClientCertificate",
    method: "DELETE",
    path: "/clientcertificates/:clientCertificateId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteClientCertificateRequest.mapFields(
        pick(["clientCertificateId"]),
      ),
    },
    input: DeleteClientCertificateRequest,
    output: Empty(202),
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const deleteDeploymentOperation = () =>
  ({
    name: "DeleteDeployment",
    method: "DELETE",
    path: "/restapis/:restApiId/deployments/:deploymentId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteDeploymentRequest.mapFields(
        pick(["restApiId", "deploymentId"]),
      ),
    },
    input: DeleteDeploymentRequest,
    output: Empty(202),
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const deleteDocumentationPartOperation = () =>
  ({
    name: "DeleteDocumentationPart",
    method: "DELETE",
    path: "/restapis/:restApiId/documentation/parts/:documentationPartId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteDocumentationPartRequest.mapFields(
        pick(["restApiId", "documentationPartId"]),
      ),
    },
    input: DeleteDocumentationPartRequest,
    output: Empty(202),
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const deleteDocumentationVersionOperation = () =>
  ({
    name: "DeleteDocumentationVersion",
    method: "DELETE",
    path: "/restapis/:restApiId/documentation/versions/:documentationVersion",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteDocumentationVersionRequest.mapFields(
        pick(["restApiId", "documentationVersion"]),
      ),
    },
    input: DeleteDocumentationVersionRequest,
    output: Empty(202),
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const deleteDomainNameOperation = () =>
  ({
    name: "DeleteDomainName",
    method: "DELETE",
    path: "/domainnames/:domainName",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteDomainNameRequest.mapFields(pick(["domainName"])),
      query: DeleteDomainNameRequest.mapFields(pick(["domainNameId"])),
    },
    input: DeleteDomainNameRequest,
    output: Empty(202),
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const deleteDomainNameAccessAssociationOperation = () =>
  ({
    name: "DeleteDomainNameAccessAssociation",
    method: "DELETE",
    path: "/domainnameaccessassociations/:domainNameAccessAssociationArn",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteDomainNameAccessAssociationRequest.mapFields(
        pick(["domainNameAccessAssociationArn"]),
      ),
    },
    input: DeleteDomainNameAccessAssociationRequest,
    output: Empty(202),
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const deleteGatewayResponseOperation = () =>
  ({
    name: "DeleteGatewayResponse",
    method: "DELETE",
    path: "/restapis/:restApiId/gatewayresponses/:responseType",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteGatewayResponseRequest.mapFields(
        pick(["responseType", "restApiId"]),
      ),
    },
    input: DeleteGatewayResponseRequest,
    output: Empty(202),
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const deleteIntegrationOperation = () =>
  ({
    name: "DeleteIntegration",
    method: "DELETE",
    path: "/restapis/:restApiId/resources/:resourceId/methods/:httpMethod/integration",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteIntegrationRequest.mapFields(
        pick(["resourceId", "restApiId", "httpMethod"]),
      ),
    },
    input: DeleteIntegrationRequest,
    output: Empty(204),
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const deleteIntegrationResponseOperation = () =>
  ({
    name: "DeleteIntegrationResponse",
    method: "DELETE",
    path: "/restapis/:restApiId/resources/:resourceId/methods/:httpMethod/integration/responses/:statusCode",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteIntegrationResponseRequest.mapFields(
        pick(["resourceId", "restApiId", "httpMethod", "statusCode"]),
      ),
    },
    input: DeleteIntegrationResponseRequest,
    output: Empty(204),
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const deleteMethodOperation = () =>
  ({
    name: "DeleteMethod",
    method: "DELETE",
    path: "/restapis/:restApiId/resources/:resourceId/methods/:httpMethod",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteMethodRequest.mapFields(
        pick(["resourceId", "restApiId", "httpMethod"]),
      ),
    },
    input: DeleteMethodRequest,
    output: Empty(204),
    errors: [
      apiGatewayErrorConflictException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const deleteMethodResponseOperation = () =>
  ({
    name: "DeleteMethodResponse",
    method: "DELETE",
    path: "/restapis/:restApiId/resources/:resourceId/methods/:httpMethod/responses/:statusCode",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteMethodResponseRequest.mapFields(
        pick(["resourceId", "restApiId", "httpMethod", "statusCode"]),
      ),
    },
    input: DeleteMethodResponseRequest,
    output: Empty(204),
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const deleteModelOperation = () =>
  ({
    name: "DeleteModel",
    method: "DELETE",
    path: "/restapis/:restApiId/models/:modelName",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteModelRequest.mapFields(pick(["modelName", "restApiId"])),
    },
    input: DeleteModelRequest,
    output: Empty(202),
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const deleteRequestValidatorOperation = () =>
  ({
    name: "DeleteRequestValidator",
    method: "DELETE",
    path: "/restapis/:restApiId/requestvalidators/:requestValidatorId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteRequestValidatorRequest.mapFields(
        pick(["requestValidatorId", "restApiId"]),
      ),
    },
    input: DeleteRequestValidatorRequest,
    output: Empty(202),
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const deleteResourceOperation = () =>
  ({
    name: "DeleteResource",
    method: "DELETE",
    path: "/restapis/:restApiId/resources/:resourceId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteResourceRequest.mapFields(
        pick(["resourceId", "restApiId"]),
      ),
    },
    input: DeleteResourceRequest,
    output: Empty(202),
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const deleteRestApiOperation = () =>
  ({
    name: "DeleteRestApi",
    method: "DELETE",
    path: "/restapis/:restApiId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteRestApiRequest.mapFields(pick(["restApiId"])),
    },
    input: DeleteRestApiRequest,
    output: Empty(202),
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const deleteStageOperation = () =>
  ({
    name: "DeleteStage",
    method: "DELETE",
    path: "/restapis/:restApiId/stages/:stageName",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteStageRequest.mapFields(pick(["stageName", "restApiId"])),
    },
    input: DeleteStageRequest,
    output: Empty(202),
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const deleteUsagePlanOperation = () =>
  ({
    name: "DeleteUsagePlan",
    method: "DELETE",
    path: "/usageplans/:usagePlanId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteUsagePlanRequest.mapFields(pick(["usagePlanId"])),
    },
    input: DeleteUsagePlanRequest,
    output: Empty(202),
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const deleteUsagePlanKeyOperation = () =>
  ({
    name: "DeleteUsagePlanKey",
    method: "DELETE",
    path: "/usageplans/:usagePlanId/keys/:keyId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteUsagePlanKeyRequest.mapFields(
        pick(["usagePlanId", "keyId"]),
      ),
    },
    input: DeleteUsagePlanKeyRequest,
    output: Empty(202),
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const deleteVpcLinkOperation = () =>
  ({
    name: "DeleteVpcLink",
    method: "DELETE",
    path: "/vpclinks/:vpcLinkId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: DeleteVpcLinkRequest.mapFields(pick(["vpcLinkId"])),
    },
    input: DeleteVpcLinkRequest,
    output: Empty(202),
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const flushStageAuthorizersCacheOperation = () =>
  ({
    name: "FlushStageAuthorizersCache",
    method: "DELETE",
    path: "/restapis/:restApiId/stages/:stageName/cache/authorizers",
    rest: {
      status: 202,
    },
    requestFields: {
      params: FlushStageAuthorizersCacheRequest.mapFields(
        pick(["stageName", "restApiId"]),
      ),
    },
    input: FlushStageAuthorizersCacheRequest,
    output: Empty(202),
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const flushStageCacheOperation = () =>
  ({
    name: "FlushStageCache",
    method: "DELETE",
    path: "/restapis/:restApiId/stages/:stageName/cache/data",
    rest: {
      status: 202,
    },
    requestFields: {
      params: FlushStageCacheRequest.mapFields(
        pick(["stageName", "restApiId"]),
      ),
    },
    input: FlushStageCacheRequest,
    output: Empty(202),
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const generateClientCertificateOperation = () =>
  ({
    name: "GenerateClientCertificate",
    method: "POST",
    path: "/clientcertificates",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: GenerateClientCertificateRequest.mapFields(
        pick(["description", "tags"]),
      ),
    },
    input: GenerateClientCertificateRequest,
    output: GenerateClientCertificateResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getAccountOperation = () =>
  ({
    name: "GetAccount",
    method: "GET",
    path: "/account",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: GetAccountRequest,
    output: GetAccountResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getApiKeyOperation = () =>
  ({
    name: "GetApiKey",
    method: "GET",
    path: "/apikeys/:apiKey",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetApiKeyRequest.mapFields(pick(["apiKey"])),
      query: GetApiKeyRequest.mapFields(pick(["includeValue"])),
    },
    input: GetApiKeyRequest,
    output: GetApiKeyResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getApiKeysOperation = () =>
  ({
    name: "GetApiKeys",
    method: "GET",
    path: "/apikeys",
    pagination: {
      inputToken: "position",
      outputToken: "position",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetApiKeysRequest.mapFields(
        pick(["includeValues", "limit", "customerId", "position", "nameQuery"]),
      ).pipe(
        encodeKeys({
          nameQuery: "name",
        }),
      ),
    },
    input: GetApiKeysRequest,
    output: GetApiKeysResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getAuthorizerOperation = () =>
  ({
    name: "GetAuthorizer",
    method: "GET",
    path: "/restapis/:restApiId/authorizers/:authorizerId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAuthorizerRequest.mapFields(
        pick(["authorizerId", "restApiId"]),
      ),
    },
    input: GetAuthorizerRequest,
    output: GetAuthorizerResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getAuthorizersOperation = () =>
  ({
    name: "GetAuthorizers",
    method: "GET",
    path: "/restapis/:restApiId/authorizers",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAuthorizersRequest.mapFields(pick(["restApiId"])),
      query: GetAuthorizersRequest.mapFields(pick(["limit", "position"])),
    },
    input: GetAuthorizersRequest,
    output: GetAuthorizersResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getBasePathMappingOperation = () =>
  ({
    name: "GetBasePathMapping",
    method: "GET",
    path: "/domainnames/:domainName/basepathmappings/:basePath",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetBasePathMappingRequest.mapFields(
        pick(["basePath", "domainName"]),
      ),
      query: GetBasePathMappingRequest.mapFields(pick(["domainNameId"])),
    },
    input: GetBasePathMappingRequest,
    output: GetBasePathMappingResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getBasePathMappingsOperation = () =>
  ({
    name: "GetBasePathMappings",
    method: "GET",
    path: "/domainnames/:domainName/basepathmappings",
    pagination: {
      inputToken: "position",
      outputToken: "position",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetBasePathMappingsRequest.mapFields(pick(["domainName"])),
      query: GetBasePathMappingsRequest.mapFields(
        pick(["domainNameId", "limit", "position"]),
      ),
    },
    input: GetBasePathMappingsRequest,
    output: GetBasePathMappingsResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getClientCertificateOperation = () =>
  ({
    name: "GetClientCertificate",
    method: "GET",
    path: "/clientcertificates/:clientCertificateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetClientCertificateRequest.mapFields(
        pick(["clientCertificateId"]),
      ),
    },
    input: GetClientCertificateRequest,
    output: GetClientCertificateResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getClientCertificatesOperation = () =>
  ({
    name: "GetClientCertificates",
    method: "GET",
    path: "/clientcertificates",
    pagination: {
      inputToken: "position",
      outputToken: "position",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetClientCertificatesRequest.mapFields(
        pick(["limit", "position"]),
      ),
    },
    input: GetClientCertificatesRequest,
    output: GetClientCertificatesResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getDeploymentOperation = () =>
  ({
    name: "GetDeployment",
    method: "GET",
    path: "/restapis/:restApiId/deployments/:deploymentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetDeploymentRequest.mapFields(
        pick(["restApiId", "deploymentId"]),
      ),
      query: GetDeploymentRequest.mapFields(pick(["embed"])),
    },
    input: GetDeploymentRequest,
    output: GetDeploymentResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorServiceUnavailableException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getDeploymentsOperation = () =>
  ({
    name: "GetDeployments",
    method: "GET",
    path: "/restapis/:restApiId/deployments",
    pagination: {
      inputToken: "position",
      outputToken: "position",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetDeploymentsRequest.mapFields(pick(["restApiId"])),
      query: GetDeploymentsRequest.mapFields(pick(["limit", "position"])),
    },
    input: GetDeploymentsRequest,
    output: GetDeploymentsResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorServiceUnavailableException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getDocumentationPartOperation = () =>
  ({
    name: "GetDocumentationPart",
    method: "GET",
    path: "/restapis/:restApiId/documentation/parts/:documentationPartId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetDocumentationPartRequest.mapFields(
        pick(["restApiId", "documentationPartId"]),
      ),
    },
    input: GetDocumentationPartRequest,
    output: GetDocumentationPartResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getDocumentationPartsOperation = () =>
  ({
    name: "GetDocumentationParts",
    method: "GET",
    path: "/restapis/:restApiId/documentation/parts",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetDocumentationPartsRequest.mapFields(pick(["restApiId"])),
      query: GetDocumentationPartsRequest.mapFields(
        pick([
          "locationStatus",
          "path",
          "limit",
          "nameQuery",
          "position",
          "type",
        ]),
      ).pipe(
        encodeKeys({
          nameQuery: "name",
        }),
      ),
    },
    input: GetDocumentationPartsRequest,
    output: GetDocumentationPartsResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getDocumentationVersionOperation = () =>
  ({
    name: "GetDocumentationVersion",
    method: "GET",
    path: "/restapis/:restApiId/documentation/versions/:documentationVersion",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetDocumentationVersionRequest.mapFields(
        pick(["restApiId", "documentationVersion"]),
      ),
    },
    input: GetDocumentationVersionRequest,
    output: GetDocumentationVersionResponseContent,
    errors: [
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getDocumentationVersionsOperation = () =>
  ({
    name: "GetDocumentationVersions",
    method: "GET",
    path: "/restapis/:restApiId/documentation/versions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetDocumentationVersionsRequest.mapFields(pick(["restApiId"])),
      query: GetDocumentationVersionsRequest.mapFields(
        pick(["limit", "position"]),
      ),
    },
    input: GetDocumentationVersionsRequest,
    output: GetDocumentationVersionsResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getDomainNameOperation = () =>
  ({
    name: "GetDomainName",
    method: "GET",
    path: "/domainnames/:domainName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetDomainNameRequest.mapFields(pick(["domainName"])),
      query: GetDomainNameRequest.mapFields(pick(["domainNameId"])),
    },
    input: GetDomainNameRequest,
    output: GetDomainNameResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getDomainNameAccessAssociationsOperation = () =>
  ({
    name: "GetDomainNameAccessAssociations",
    method: "GET",
    path: "/domainnameaccessassociations",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetDomainNameAccessAssociationsRequest.mapFields(
        pick(["resourceOwner", "limit", "position"]),
      ),
    },
    input: GetDomainNameAccessAssociationsRequest,
    output: GetDomainNameAccessAssociationsResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getDomainNamesOperation = () =>
  ({
    name: "GetDomainNames",
    method: "GET",
    path: "/domainnames",
    pagination: {
      inputToken: "position",
      outputToken: "position",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetDomainNamesRequest.mapFields(
        pick(["resourceOwner", "limit", "position"]),
      ),
    },
    input: GetDomainNamesRequest,
    output: GetDomainNamesResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getExportOperation = () =>
  ({
    name: "GetExport",
    method: "GET",
    path: "/restapis/:restApiId/stages/:stageName/exports/:exportType",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetExportRequest.mapFields(
        pick(["stageName", "restApiId", "exportType"]),
      ),
      headers: GetExportRequest.mapFields(pick(["accepts"])).pipe(
        encodeKeys({
          accepts: "Accept",
        }),
      ),
      query: awsHttpQueryParams(
        GetExportRequest.mapFields(pick(["parameters"])),
        "parameters",
      ),
    },
    input: GetExportRequest,
    output: ExportResponse.pipe(
      encodeToWithHeaders(
        {
          body: awsHttpBlobBody("body", "application/octet-stream"),
          headers: {
            "content-type": toCodecStringTree(
              ExportResponse.fields.contentType,
            ),
            "content-disposition": toCodecStringTree(
              ExportResponse.fields.contentDisposition,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                "content-type": "contentType",
                "content-disposition": "contentDisposition",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["body"]),
            headers: renameKeys(value, {
              contentType: "content-type",
              contentDisposition: "content-disposition",
            }),
          }),
        },
      ),
    ),
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getGatewayResponseOperation = () =>
  ({
    name: "GetGatewayResponse",
    method: "GET",
    path: "/restapis/:restApiId/gatewayresponses/:responseType",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetGatewayResponseRequest.mapFields(
        pick(["responseType", "restApiId"]),
      ),
    },
    input: GetGatewayResponseRequest,
    output: GetGatewayResponseResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getGatewayResponsesOperation = () =>
  ({
    name: "GetGatewayResponses",
    method: "GET",
    path: "/restapis/:restApiId/gatewayresponses",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetGatewayResponsesRequest.mapFields(pick(["restApiId"])),
      query: GetGatewayResponsesRequest.mapFields(pick(["limit", "position"])),
    },
    input: GetGatewayResponsesRequest,
    output: GetGatewayResponsesResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getIntegrationOperation = () =>
  ({
    name: "GetIntegration",
    method: "GET",
    path: "/restapis/:restApiId/resources/:resourceId/methods/:httpMethod/integration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetIntegrationRequest.mapFields(
        pick(["resourceId", "restApiId", "httpMethod"]),
      ),
    },
    input: GetIntegrationRequest,
    output: GetIntegrationResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getIntegrationResponseOperation = () =>
  ({
    name: "GetIntegrationResponse",
    method: "GET",
    path: "/restapis/:restApiId/resources/:resourceId/methods/:httpMethod/integration/responses/:statusCode",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetIntegrationResponseRequest.mapFields(
        pick(["resourceId", "restApiId", "httpMethod", "statusCode"]),
      ),
    },
    input: GetIntegrationResponseRequest,
    output: GetIntegrationResponseResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getMethodOperation = () =>
  ({
    name: "GetMethod",
    method: "GET",
    path: "/restapis/:restApiId/resources/:resourceId/methods/:httpMethod",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetMethodRequest.mapFields(
        pick(["resourceId", "restApiId", "httpMethod"]),
      ),
    },
    input: GetMethodRequest,
    output: GetMethodResponseContent,
    errors: [
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getMethodResponseOperation = () =>
  ({
    name: "GetMethodResponse",
    method: "GET",
    path: "/restapis/:restApiId/resources/:resourceId/methods/:httpMethod/responses/:statusCode",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetMethodResponseRequest.mapFields(
        pick(["resourceId", "restApiId", "httpMethod", "statusCode"]),
      ),
    },
    input: GetMethodResponseRequest,
    output: GetMethodResponseResponseContent,
    errors: [
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getModelOperation = () =>
  ({
    name: "GetModel",
    method: "GET",
    path: "/restapis/:restApiId/models/:modelName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetModelRequest.mapFields(pick(["modelName", "restApiId"])),
      query: GetModelRequest.mapFields(pick(["flatten"])),
    },
    input: GetModelRequest,
    output: GetModelResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getModelTemplateOperation = () =>
  ({
    name: "GetModelTemplate",
    method: "GET",
    path: "/restapis/:restApiId/models/:modelName/default_template",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetModelTemplateRequest.mapFields(
        pick(["modelName", "restApiId"]),
      ),
    },
    input: GetModelTemplateRequest,
    output: GetModelTemplateResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getModelsOperation = () =>
  ({
    name: "GetModels",
    method: "GET",
    path: "/restapis/:restApiId/models",
    pagination: {
      inputToken: "position",
      outputToken: "position",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetModelsRequest.mapFields(pick(["restApiId"])),
      query: GetModelsRequest.mapFields(pick(["limit", "position"])),
    },
    input: GetModelsRequest,
    output: GetModelsResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getRequestValidatorOperation = () =>
  ({
    name: "GetRequestValidator",
    method: "GET",
    path: "/restapis/:restApiId/requestvalidators/:requestValidatorId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetRequestValidatorRequest.mapFields(
        pick(["requestValidatorId", "restApiId"]),
      ),
    },
    input: GetRequestValidatorRequest,
    output: GetRequestValidatorResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getRequestValidatorsOperation = () =>
  ({
    name: "GetRequestValidators",
    method: "GET",
    path: "/restapis/:restApiId/requestvalidators",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetRequestValidatorsRequest.mapFields(pick(["restApiId"])),
      query: GetRequestValidatorsRequest.mapFields(pick(["limit", "position"])),
    },
    input: GetRequestValidatorsRequest,
    output: GetRequestValidatorsResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getResourceOperation = () =>
  ({
    name: "GetResource",
    method: "GET",
    path: "/restapis/:restApiId/resources/:resourceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetResourceRequest.mapFields(pick(["resourceId", "restApiId"])),
      query: GetResourceRequest.mapFields(pick(["embed"])),
    },
    input: GetResourceRequest,
    output: GetResourceResponseContent,
    errors: [
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getResourcesOperation = () =>
  ({
    name: "GetResources",
    method: "GET",
    path: "/restapis/:restApiId/resources",
    pagination: {
      inputToken: "position",
      outputToken: "position",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetResourcesRequest.mapFields(pick(["restApiId"])),
      query: GetResourcesRequest.mapFields(
        pick(["limit", "position", "embed"]),
      ),
    },
    input: GetResourcesRequest,
    output: GetResourcesResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getRestApiOperation = () =>
  ({
    name: "GetRestApi",
    method: "GET",
    path: "/restapis/:restApiId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetRestApiRequest.mapFields(pick(["restApiId"])),
    },
    input: GetRestApiRequest,
    output: GetRestApiResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getRestApisOperation = () =>
  ({
    name: "GetRestApis",
    method: "GET",
    path: "/restapis",
    pagination: {
      inputToken: "position",
      outputToken: "position",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetRestApisRequest.mapFields(pick(["limit", "position"])),
    },
    input: GetRestApisRequest,
    output: GetRestApisResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getSdkOperation = () =>
  ({
    name: "GetSdk",
    method: "GET",
    path: "/restapis/:restApiId/stages/:stageName/sdks/:sdkType",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetSdkRequest.mapFields(
        pick(["stageName", "restApiId", "sdkType"]),
      ),
      query: awsHttpQueryParams(
        GetSdkRequest.mapFields(pick(["parameters"])),
        "parameters",
      ),
    },
    input: GetSdkRequest,
    output: SdkResponse.pipe(
      encodeToWithHeaders(
        {
          body: awsHttpBlobBody("body", "application/octet-stream"),
          headers: {
            "content-type": toCodecStringTree(SdkResponse.fields.contentType),
            "content-disposition": toCodecStringTree(
              SdkResponse.fields.contentDisposition,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                "content-type": "contentType",
                "content-disposition": "contentDisposition",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["body"]),
            headers: renameKeys(value, {
              contentType: "content-type",
              contentDisposition: "content-disposition",
            }),
          }),
        },
      ),
    ),
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getSdkTypeOperation = () =>
  ({
    name: "GetSdkType",
    method: "GET",
    path: "/sdktypes/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetSdkTypeRequest.mapFields(pick(["id"])),
    },
    input: GetSdkTypeRequest,
    output: GetSdkTypeResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getSdkTypesOperation = () =>
  ({
    name: "GetSdkTypes",
    method: "GET",
    path: "/sdktypes",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetSdkTypesRequest.mapFields(pick(["limit", "position"])),
    },
    input: GetSdkTypesRequest,
    output: GetSdkTypesResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getStageOperation = () =>
  ({
    name: "GetStage",
    method: "GET",
    path: "/restapis/:restApiId/stages/:stageName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetStageRequest.mapFields(pick(["stageName", "restApiId"])),
    },
    input: GetStageRequest,
    output: GetStageResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getStagesOperation = () =>
  ({
    name: "GetStages",
    method: "GET",
    path: "/restapis/:restApiId/stages",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetStagesRequest.mapFields(pick(["restApiId"])),
      query: GetStagesRequest.mapFields(pick(["deploymentId"])),
    },
    input: GetStagesRequest,
    output: GetStagesResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getTagsOperation = () =>
  ({
    name: "GetTags",
    method: "GET",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetTagsRequest.mapFields(pick(["resourceArn"])),
      query: GetTagsRequest.mapFields(pick(["limit", "position"])),
    },
    input: GetTagsRequest,
    output: GetTagsResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getUsageOperation = () =>
  ({
    name: "GetUsage",
    method: "GET",
    path: "/usageplans/:usagePlanId/usage",
    pagination: {
      inputToken: "position",
      outputToken: "position",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetUsageRequest.mapFields(pick(["usagePlanId"])),
      query: GetUsageRequest.mapFields(
        pick(["endDate", "limit", "keyId", "position", "startDate"]),
      ),
    },
    input: GetUsageRequest,
    output: GetUsageResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getUsagePlanOperation = () =>
  ({
    name: "GetUsagePlan",
    method: "GET",
    path: "/usageplans/:usagePlanId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetUsagePlanRequest.mapFields(pick(["usagePlanId"])),
    },
    input: GetUsagePlanRequest,
    output: GetUsagePlanResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getUsagePlanKeyOperation = () =>
  ({
    name: "GetUsagePlanKey",
    method: "GET",
    path: "/usageplans/:usagePlanId/keys/:keyId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetUsagePlanKeyRequest.mapFields(pick(["usagePlanId", "keyId"])),
    },
    input: GetUsagePlanKeyRequest,
    output: GetUsagePlanKeyResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getUsagePlanKeysOperation = () =>
  ({
    name: "GetUsagePlanKeys",
    method: "GET",
    path: "/usageplans/:usagePlanId/keys",
    pagination: {
      inputToken: "position",
      outputToken: "position",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetUsagePlanKeysRequest.mapFields(pick(["usagePlanId"])),
      query: GetUsagePlanKeysRequest.mapFields(
        pick(["limit", "position", "nameQuery"]),
      ).pipe(
        encodeKeys({
          nameQuery: "name",
        }),
      ),
    },
    input: GetUsagePlanKeysRequest,
    output: GetUsagePlanKeysResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getUsagePlansOperation = () =>
  ({
    name: "GetUsagePlans",
    method: "GET",
    path: "/usageplans",
    pagination: {
      inputToken: "position",
      outputToken: "position",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetUsagePlansRequest.mapFields(
        pick(["limit", "keyId", "position"]),
      ),
    },
    input: GetUsagePlansRequest,
    output: GetUsagePlansResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getVpcLinkOperation = () =>
  ({
    name: "GetVpcLink",
    method: "GET",
    path: "/vpclinks/:vpcLinkId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetVpcLinkRequest.mapFields(pick(["vpcLinkId"])),
    },
    input: GetVpcLinkRequest,
    output: GetVpcLinkResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const getVpcLinksOperation = () =>
  ({
    name: "GetVpcLinks",
    method: "GET",
    path: "/vpclinks",
    pagination: {
      inputToken: "position",
      outputToken: "position",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetVpcLinksRequest.mapFields(pick(["limit", "position"])),
    },
    input: GetVpcLinksRequest,
    output: GetVpcLinksResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const importApiKeysOperation = () =>
  ({
    name: "ImportApiKeys",
    method: "POST",
    path: "/apikeys?mode=import",
    rest: {
      status: 201,
    },
    requestFields: {
      query: ImportApiKeysRequest.mapFields(
        pick(["format", "failOnWarnings"]),
      ).pipe(
        encodeKeys({
          failOnWarnings: "failonwarnings",
        }),
      ),
      payload: awsHttpBlobRequest(
        ImportApiKeysRequest,
        (value) => value.body,
        "application/octet-stream",
      ),
    },
    input: ImportApiKeysRequest,
    output: ImportApiKeysResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const importDocumentationPartsOperation = () =>
  ({
    name: "ImportDocumentationParts",
    method: "PUT",
    path: "/restapis/:restApiId/documentation/parts",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ImportDocumentationPartsRequest.mapFields(pick(["restApiId"])),
      query: ImportDocumentationPartsRequest.mapFields(
        pick(["mode", "failOnWarnings"]),
      ).pipe(
        encodeKeys({
          failOnWarnings: "failonwarnings",
        }),
      ),
      payload: awsHttpBlobRequest(
        ImportDocumentationPartsRequest,
        (value) => value.body,
        "application/octet-stream",
      ),
    },
    input: ImportDocumentationPartsRequest,
    output: ImportDocumentationPartsResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const importRestApiOperation = () =>
  ({
    name: "ImportRestApi",
    method: "POST",
    path: "/restapis?mode=import",
    rest: {
      status: 201,
    },
    requestFields: {
      query: awsHttpQueryParams(
        ImportRestApiRequest.mapFields(pick(["parameters"])),
        "parameters",
        ImportRestApiRequest.mapFields(pick(["failOnWarnings"])).pipe(
          encodeKeys({
            failOnWarnings: "failonwarnings",
          }),
        ),
      ),
      payload: awsHttpBlobRequest(
        ImportRestApiRequest,
        (value) => value.body,
        "application/octet-stream",
      ),
    },
    input: ImportRestApiRequest,
    output: ImportRestApiResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const putGatewayResponseOperation = () =>
  ({
    name: "PutGatewayResponse",
    method: "PUT",
    path: "/restapis/:restApiId/gatewayresponses/:responseType",
    rest: {
      status: 201,
    },
    requestFields: {
      params: PutGatewayResponseRequest.mapFields(
        pick(["responseType", "restApiId"]),
      ),
      payload: PutGatewayResponseRequest.mapFields(
        pick(["responseParameters", "responseTemplates", "statusCode"]),
      ),
    },
    input: PutGatewayResponseRequest,
    output: PutGatewayResponseResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const putIntegrationOperation = () =>
  ({
    name: "PutIntegration",
    method: "PUT",
    path: "/restapis/:restApiId/resources/:resourceId/methods/:httpMethod/integration",
    rest: {
      status: 201,
    },
    requestFields: {
      params: PutIntegrationRequest.mapFields(
        pick(["resourceId", "requestHttpMethod", "restApiId"]),
      ).pipe(
        encodeKeys({
          requestHttpMethod: "httpMethod",
        }),
      ),
      payload: PutIntegrationRequest.mapFields(
        pick([
          "httpMethod",
          "credentials",
          "requestParameters",
          "cacheKeyParameters",
          "integrationTarget",
          "contentHandling",
          "type",
          "cacheNamespace",
          "uri",
          "connectionType",
          "responseTransferMode",
          "timeoutInMillis",
          "tlsConfig",
          "requestTemplates",
          "passthroughBehavior",
          "connectionId",
        ]),
      ),
    },
    input: PutIntegrationRequest,
    output: PutIntegrationResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const putIntegrationResponseOperation = () =>
  ({
    name: "PutIntegrationResponse",
    method: "PUT",
    path: "/restapis/:restApiId/resources/:resourceId/methods/:httpMethod/integration/responses/:statusCode",
    rest: {
      status: 201,
    },
    requestFields: {
      params: PutIntegrationResponseRequest.mapFields(
        pick(["resourceId", "restApiId", "httpMethod", "statusCode"]),
      ),
      payload: PutIntegrationResponseRequest.mapFields(
        pick([
          "responseParameters",
          "selectionPattern",
          "contentHandling",
          "responseTemplates",
        ]),
      ),
    },
    input: PutIntegrationResponseRequest,
    output: PutIntegrationResponseResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const putMethodOperation = () =>
  ({
    name: "PutMethod",
    method: "PUT",
    path: "/restapis/:restApiId/resources/:resourceId/methods/:httpMethod",
    rest: {
      status: 201,
    },
    requestFields: {
      params: PutMethodRequest.mapFields(
        pick(["resourceId", "restApiId", "httpMethod"]),
      ),
      payload: PutMethodRequest.mapFields(
        pick([
          "requestValidatorId",
          "authorizerId",
          "apiKeyRequired",
          "requestModels",
          "authorizationScopes",
          "requestParameters",
          "authorizationType",
          "operationName",
        ]),
      ),
    },
    input: PutMethodRequest,
    output: PutMethodResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const putMethodResponseOperation = () =>
  ({
    name: "PutMethodResponse",
    method: "PUT",
    path: "/restapis/:restApiId/resources/:resourceId/methods/:httpMethod/responses/:statusCode",
    rest: {
      status: 201,
    },
    requestFields: {
      params: PutMethodResponseRequest.mapFields(
        pick(["resourceId", "restApiId", "httpMethod", "statusCode"]),
      ),
      payload: PutMethodResponseRequest.mapFields(
        pick(["responseParameters", "responseModels"]),
      ),
    },
    input: PutMethodResponseRequest,
    output: PutMethodResponseResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const putRestApiOperation = () =>
  ({
    name: "PutRestApi",
    method: "PUT",
    path: "/restapis/:restApiId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutRestApiRequest.mapFields(pick(["restApiId"])),
      query: awsHttpQueryParams(
        PutRestApiRequest.mapFields(pick(["parameters"])),
        "parameters",
        PutRestApiRequest.mapFields(pick(["mode", "failOnWarnings"])).pipe(
          encodeKeys({
            failOnWarnings: "failonwarnings",
          }),
        ),
      ),
      payload: awsHttpBlobRequest(
        PutRestApiRequest,
        (value) => value.body,
        "application/octet-stream",
      ),
    },
    input: PutRestApiRequest,
    output: PutRestApiResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const rejectDomainNameAccessAssociationOperation = () =>
  ({
    name: "RejectDomainNameAccessAssociation",
    method: "POST",
    path: "/rejectdomainnameaccessassociations",
    rest: {
      status: 202,
    },
    requestFields: {
      query: RejectDomainNameAccessAssociationRequest.mapFields(
        pick(["domainNameAccessAssociationArn", "domainNameArn"]),
      ),
    },
    input: RejectDomainNameAccessAssociationRequest,
    output: Empty(202),
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "PUT",
    path: "/tags/:resourceArn",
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
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const testInvokeAuthorizerOperation = () =>
  ({
    name: "TestInvokeAuthorizer",
    method: "POST",
    path: "/restapis/:restApiId/authorizers/:authorizerId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: TestInvokeAuthorizerRequest.mapFields(
        pick(["authorizerId", "restApiId"]),
      ),
      payload: TestInvokeAuthorizerRequest.mapFields(
        pick([
          "pathWithQueryString",
          "headers",
          "multiValueHeaders",
          "body",
          "stageVariables",
          "additionalContext",
        ]),
      ),
    },
    input: TestInvokeAuthorizerRequest,
    output: TestInvokeAuthorizerResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const testInvokeMethodOperation = () =>
  ({
    name: "TestInvokeMethod",
    method: "POST",
    path: "/restapis/:restApiId/resources/:resourceId/methods/:httpMethod",
    rest: {
      status: 200,
    },
    requestFields: {
      params: TestInvokeMethodRequest.mapFields(
        pick(["resourceId", "restApiId", "httpMethod"]),
      ),
      payload: TestInvokeMethodRequest.mapFields(
        pick([
          "pathWithQueryString",
          "headers",
          "multiValueHeaders",
          "clientCertificateId",
          "body",
          "stageVariables",
        ]),
      ),
    },
    input: TestInvokeMethodRequest,
    output: TestInvokeMethodResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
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
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(204),
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const updateAccountOperation = () =>
  ({
    name: "UpdateAccount",
    method: "PATCH",
    path: "/account",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateAccountRequest.mapFields(pick(["patchOperations"])),
    },
    input: UpdateAccountRequest,
    output: UpdateAccountResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const updateApiKeyOperation = () =>
  ({
    name: "UpdateApiKey",
    method: "PATCH",
    path: "/apikeys/:apiKey",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateApiKeyRequest.mapFields(pick(["apiKey"])),
      payload: UpdateApiKeyRequest.mapFields(pick(["patchOperations"])),
    },
    input: UpdateApiKeyRequest,
    output: UpdateApiKeyResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const updateAuthorizerOperation = () =>
  ({
    name: "UpdateAuthorizer",
    method: "PATCH",
    path: "/restapis/:restApiId/authorizers/:authorizerId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAuthorizerRequest.mapFields(
        pick(["authorizerId", "restApiId"]),
      ),
      payload: UpdateAuthorizerRequest.mapFields(pick(["patchOperations"])),
    },
    input: UpdateAuthorizerRequest,
    output: UpdateAuthorizerResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const updateBasePathMappingOperation = () =>
  ({
    name: "UpdateBasePathMapping",
    method: "PATCH",
    path: "/domainnames/:domainName/basepathmappings/:basePath",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateBasePathMappingRequest.mapFields(
        pick(["basePath", "domainName"]),
      ),
      query: UpdateBasePathMappingRequest.mapFields(pick(["domainNameId"])),
      payload: UpdateBasePathMappingRequest.mapFields(
        pick(["patchOperations"]),
      ),
    },
    input: UpdateBasePathMappingRequest,
    output: UpdateBasePathMappingResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const updateClientCertificateOperation = () =>
  ({
    name: "UpdateClientCertificate",
    method: "PATCH",
    path: "/clientcertificates/:clientCertificateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateClientCertificateRequest.mapFields(
        pick(["clientCertificateId"]),
      ),
      payload: UpdateClientCertificateRequest.mapFields(
        pick(["patchOperations"]),
      ),
    },
    input: UpdateClientCertificateRequest,
    output: UpdateClientCertificateResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const updateDeploymentOperation = () =>
  ({
    name: "UpdateDeployment",
    method: "PATCH",
    path: "/restapis/:restApiId/deployments/:deploymentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateDeploymentRequest.mapFields(
        pick(["restApiId", "deploymentId"]),
      ),
      payload: UpdateDeploymentRequest.mapFields(pick(["patchOperations"])),
    },
    input: UpdateDeploymentRequest,
    output: UpdateDeploymentResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorServiceUnavailableException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const updateDocumentationPartOperation = () =>
  ({
    name: "UpdateDocumentationPart",
    method: "PATCH",
    path: "/restapis/:restApiId/documentation/parts/:documentationPartId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateDocumentationPartRequest.mapFields(
        pick(["restApiId", "documentationPartId"]),
      ),
      payload: UpdateDocumentationPartRequest.mapFields(
        pick(["patchOperations"]),
      ),
    },
    input: UpdateDocumentationPartRequest,
    output: UpdateDocumentationPartResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const updateDocumentationVersionOperation = () =>
  ({
    name: "UpdateDocumentationVersion",
    method: "PATCH",
    path: "/restapis/:restApiId/documentation/versions/:documentationVersion",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateDocumentationVersionRequest.mapFields(
        pick(["restApiId", "documentationVersion"]),
      ),
      payload: UpdateDocumentationVersionRequest.mapFields(
        pick(["patchOperations"]),
      ),
    },
    input: UpdateDocumentationVersionRequest,
    output: UpdateDocumentationVersionResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const updateDomainNameOperation = () =>
  ({
    name: "UpdateDomainName",
    method: "PATCH",
    path: "/domainnames/:domainName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateDomainNameRequest.mapFields(pick(["domainName"])),
      query: UpdateDomainNameRequest.mapFields(pick(["domainNameId"])),
      payload: UpdateDomainNameRequest.mapFields(pick(["patchOperations"])),
    },
    input: UpdateDomainNameRequest,
    output: UpdateDomainNameResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const updateGatewayResponseOperation = () =>
  ({
    name: "UpdateGatewayResponse",
    method: "PATCH",
    path: "/restapis/:restApiId/gatewayresponses/:responseType",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateGatewayResponseRequest.mapFields(
        pick(["responseType", "restApiId"]),
      ),
      payload: UpdateGatewayResponseRequest.mapFields(
        pick(["patchOperations"]),
      ),
    },
    input: UpdateGatewayResponseRequest,
    output: UpdateGatewayResponseResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const updateIntegrationOperation = () =>
  ({
    name: "UpdateIntegration",
    method: "PATCH",
    path: "/restapis/:restApiId/resources/:resourceId/methods/:httpMethod/integration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateIntegrationRequest.mapFields(
        pick(["resourceId", "restApiId", "httpMethod"]),
      ),
      payload: UpdateIntegrationRequest.mapFields(pick(["patchOperations"])),
    },
    input: UpdateIntegrationRequest,
    output: UpdateIntegrationResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const updateIntegrationResponseOperation = () =>
  ({
    name: "UpdateIntegrationResponse",
    method: "PATCH",
    path: "/restapis/:restApiId/resources/:resourceId/methods/:httpMethod/integration/responses/:statusCode",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateIntegrationResponseRequest.mapFields(
        pick(["resourceId", "restApiId", "httpMethod", "statusCode"]),
      ),
      payload: UpdateIntegrationResponseRequest.mapFields(
        pick(["patchOperations"]),
      ),
    },
    input: UpdateIntegrationResponseRequest,
    output: UpdateIntegrationResponseResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const updateMethodOperation = () =>
  ({
    name: "UpdateMethod",
    method: "PATCH",
    path: "/restapis/:restApiId/resources/:resourceId/methods/:httpMethod",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateMethodRequest.mapFields(
        pick(["resourceId", "restApiId", "httpMethod"]),
      ),
      payload: UpdateMethodRequest.mapFields(pick(["patchOperations"])),
    },
    input: UpdateMethodRequest,
    output: UpdateMethodResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const updateMethodResponseOperation = () =>
  ({
    name: "UpdateMethodResponse",
    method: "PATCH",
    path: "/restapis/:restApiId/resources/:resourceId/methods/:httpMethod/responses/:statusCode",
    rest: {
      status: 201,
    },
    requestFields: {
      params: UpdateMethodResponseRequest.mapFields(
        pick(["resourceId", "restApiId", "httpMethod", "statusCode"]),
      ),
      payload: UpdateMethodResponseRequest.mapFields(pick(["patchOperations"])),
    },
    input: UpdateMethodResponseRequest,
    output: UpdateMethodResponseResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const updateModelOperation = () =>
  ({
    name: "UpdateModel",
    method: "PATCH",
    path: "/restapis/:restApiId/models/:modelName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateModelRequest.mapFields(pick(["modelName", "restApiId"])),
      payload: UpdateModelRequest.mapFields(pick(["patchOperations"])),
    },
    input: UpdateModelRequest,
    output: UpdateModelResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const updateRequestValidatorOperation = () =>
  ({
    name: "UpdateRequestValidator",
    method: "PATCH",
    path: "/restapis/:restApiId/requestvalidators/:requestValidatorId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateRequestValidatorRequest.mapFields(
        pick(["requestValidatorId", "restApiId"]),
      ),
      payload: UpdateRequestValidatorRequest.mapFields(
        pick(["patchOperations"]),
      ),
    },
    input: UpdateRequestValidatorRequest,
    output: UpdateRequestValidatorResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const updateResourceOperation = () =>
  ({
    name: "UpdateResource",
    method: "PATCH",
    path: "/restapis/:restApiId/resources/:resourceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateResourceRequest.mapFields(
        pick(["resourceId", "restApiId"]),
      ),
      payload: UpdateResourceRequest.mapFields(pick(["patchOperations"])),
    },
    input: UpdateResourceRequest,
    output: UpdateResourceResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const updateRestApiOperation = () =>
  ({
    name: "UpdateRestApi",
    method: "PATCH",
    path: "/restapis/:restApiId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateRestApiRequest.mapFields(pick(["restApiId"])),
      payload: UpdateRestApiRequest.mapFields(pick(["patchOperations"])),
    },
    input: UpdateRestApiRequest,
    output: UpdateRestApiResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const updateStageOperation = () =>
  ({
    name: "UpdateStage",
    method: "PATCH",
    path: "/restapis/:restApiId/stages/:stageName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateStageRequest.mapFields(pick(["stageName", "restApiId"])),
      payload: UpdateStageRequest.mapFields(pick(["patchOperations"])),
    },
    input: UpdateStageRequest,
    output: UpdateStageResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const updateUsageOperation = () =>
  ({
    name: "UpdateUsage",
    method: "PATCH",
    path: "/usageplans/:usagePlanId/keys/:keyId/usage",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateUsageRequest.mapFields(pick(["usagePlanId", "keyId"])),
      payload: UpdateUsageRequest.mapFields(pick(["patchOperations"])),
    },
    input: UpdateUsageRequest,
    output: UpdateUsageResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const updateUsagePlanOperation = () =>
  ({
    name: "UpdateUsagePlan",
    method: "PATCH",
    path: "/usageplans/:usagePlanId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateUsagePlanRequest.mapFields(pick(["usagePlanId"])),
      payload: UpdateUsagePlanRequest.mapFields(pick(["patchOperations"])),
    },
    input: UpdateUsagePlanRequest,
    output: UpdateUsagePlanResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

const updateVpcLinkOperation = () =>
  ({
    name: "UpdateVpcLink",
    method: "PATCH",
    path: "/vpclinks/:vpcLinkId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateVpcLinkRequest.mapFields(pick(["vpcLinkId"])),
      payload: UpdateVpcLinkRequest.mapFields(pick(["patchOperations"])),
    },
    input: UpdateVpcLinkRequest,
    output: UpdateVpcLinkResponseContent,
    errors: [
      apiGatewayErrorBadRequestException,
      apiGatewayErrorConflictException,
      apiGatewayErrorLimitExceededException,
      apiGatewayErrorNotFoundException,
      apiGatewayErrorTooManyRequestsException,
      apiGatewayErrorUnauthorizedException,
    ],
  }) as const;

/** Create an ApiKey resource. */
export const makeCreateApiKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createApiKeyOperation()),
  );

/** Adds a new Authorizer resource to an existing RestApi resource. */
export const makeCreateAuthorizer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createAuthorizerOperation()),
  );

/** Creates a new BasePathMapping resource. */
export const makeCreateBasePathMapping = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createBasePathMappingOperation()),
  );

/** Creates a Deployment resource, which makes a specified RestApi callable over the internet. */
export const makeCreateDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createDeploymentOperation()),
  );

/** Creates a documentation part. */
export const makeCreateDocumentationPart = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createDocumentationPartOperation()),
  );

/** Creates a documentation version */
export const makeCreateDocumentationVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createDocumentationVersionOperation()),
  );

/** Creates a new domain name. */
export const makeCreateDomainName = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createDomainNameOperation()),
  );

/** Creates a domain name access association resource between an access association source and a private custom domain name. */
export const makeCreateDomainNameAccessAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(
      createDomainNameAccessAssociationOperation(),
    ),
  );

/** Adds a new Model resource to an existing RestApi resource. */
export const makeCreateModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createModelOperation()),
  );

/** Creates a RequestValidator of a given RestApi. */
export const makeCreateRequestValidator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createRequestValidatorOperation()),
  );

/** Creates a Resource resource. */
export const makeCreateResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createResourceOperation()),
  );

/** Creates a new RestApi resource. */
export const makeCreateRestApi = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createRestApiOperation()),
  );

/** Creates a new Stage resource that references a pre-existing Deployment for the API. */
export const makeCreateStage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createStageOperation()),
  );

/** Creates a usage plan with the throttle and quota limits, as well as the associated API stages, specified in the payload. */
export const makeCreateUsagePlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createUsagePlanOperation()),
  );

/** Creates a usage plan key for adding an existing API key to a usage plan. */
export const makeCreateUsagePlanKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createUsagePlanKeyOperation()),
  );

/** Creates a VPC link, under the caller's account in a selected region, in an asynchronous operation that typically takes 2-4 minutes to complete and become operational. The caller must have permissions to create and update VPC Endpoint services. */
export const makeCreateVpcLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createVpcLinkOperation()),
  );

/** Deletes the ApiKey resource. Success means AWS accepted the request. */
export const makeDeleteApiKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteApiKeyOperation()),
  );

/** Deletes an existing Authorizer resource. Success means AWS accepted the request. */
export const makeDeleteAuthorizer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteAuthorizerOperation()),
  );

/** Deletes the BasePathMapping resource. Success means AWS accepted the request. */
export const makeDeleteBasePathMapping = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteBasePathMappingOperation()),
  );

/** Deletes the ClientCertificate resource. Success means AWS accepted the request. */
export const makeDeleteClientCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteClientCertificateOperation()),
  );

/** Deletes a Deployment resource. Deleting a deployment will only succeed if there are no Stage resources associated with it. Success means AWS accepted the request. */
export const makeDeleteDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteDeploymentOperation()),
  );

/** Deletes a documentation part Success means AWS accepted the request. */
export const makeDeleteDocumentationPart = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteDocumentationPartOperation()),
  );

/** Deletes a documentation version. Success means AWS accepted the request. */
export const makeDeleteDocumentationVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteDocumentationVersionOperation()),
  );

/** Deletes the DomainName resource. Success means AWS accepted the request. */
export const makeDeleteDomainName = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteDomainNameOperation()),
  );

/** Deletes the DomainNameAccessAssociation resource. Success means AWS accepted the request. */
export const makeDeleteDomainNameAccessAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(
      deleteDomainNameAccessAssociationOperation(),
    ),
  );

/** Clears any customization of a GatewayResponse of a specified response type on the given RestApi and resets it with the default settings. Success means AWS accepted the request. */
export const makeDeleteGatewayResponse = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteGatewayResponseOperation()),
  );

/** Represents a delete integration. Success means AWS accepted the request. */
export const makeDeleteIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteIntegrationOperation()),
  );

/** Represents a delete integration response. Success means AWS accepted the request. */
export const makeDeleteIntegrationResponse = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteIntegrationResponseOperation()),
  );

/** Deletes an existing Method resource. Success means AWS accepted the request. */
export const makeDeleteMethod = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteMethodOperation()),
  );

/** Deletes an existing MethodResponse resource. Success means AWS accepted the request. */
export const makeDeleteMethodResponse = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteMethodResponseOperation()),
  );

/** Deletes a model. Success means AWS accepted the request. */
export const makeDeleteModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteModelOperation()),
  );

/** Deletes a RequestValidator of a given RestApi. Success means AWS accepted the request. */
export const makeDeleteRequestValidator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteRequestValidatorOperation()),
  );

/** Deletes a Resource resource. Success means AWS accepted the request. */
export const makeDeleteResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteResourceOperation()),
  );

/** Deletes the specified API. Success means AWS accepted the request. */
export const makeDeleteRestApi = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteRestApiOperation()),
  );

/** Deletes a Stage resource. Success means AWS accepted the request. */
export const makeDeleteStage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteStageOperation()),
  );

/** Deletes a usage plan of a given plan Id. Success means AWS accepted the request. */
export const makeDeleteUsagePlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteUsagePlanOperation()),
  );

/** Deletes a usage plan key and remove the underlying API key from the associated usage plan. Success means AWS accepted the request. */
export const makeDeleteUsagePlanKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteUsagePlanKeyOperation()),
  );

/** Deletes an existing VpcLink of a specified identifier. Success means AWS accepted the request. */
export const makeDeleteVpcLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteVpcLinkOperation()),
  );

/** Flushes all authorizer cache entries on a stage. Success means AWS accepted the request. */
export const makeFlushStageAuthorizersCache = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(flushStageAuthorizersCacheOperation()),
  );

/** Flushes a stage's cache. Success means AWS accepted the request. */
export const makeFlushStageCache = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(flushStageCacheOperation()),
  );

/** Generates a ClientCertificate resource. */
export const makeGenerateClientCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(generateClientCertificateOperation()),
  );

/** Gets information about the current Account resource. */
export const makeGetAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getAccountOperation()),
  );

/** Gets information about the current ApiKey resource. */
export const makeGetApiKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getApiKeyOperation()),
  );

/** Gets information about the current ApiKeys resource. This call returns one page. Use getApiKeysPages to read subsequent pages. */
export const makeGetApiKeys = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getApiKeysOperation()),
  );

/** Describe an existing Authorizer resource. */
export const makeGetAuthorizer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getAuthorizerOperation()),
  );

/** Describe an existing Authorizers resource. */
export const makeGetAuthorizers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getAuthorizersOperation()),
  );

/** Describe a BasePathMapping resource. */
export const makeGetBasePathMapping = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getBasePathMappingOperation()),
  );

/** Represents a collection of BasePathMapping resources. This call returns one page. Use getBasePathMappingsPages to read subsequent pages. */
export const makeGetBasePathMappings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getBasePathMappingsOperation()),
  );

/** Gets information about the current ClientCertificate resource. */
export const makeGetClientCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getClientCertificateOperation()),
  );

/** Gets a collection of ClientCertificate resources. This call returns one page. Use getClientCertificatesPages to read subsequent pages. */
export const makeGetClientCertificates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getClientCertificatesOperation()),
  );

/** Gets information about a Deployment resource. */
export const makeGetDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getDeploymentOperation()),
  );

/** Gets information about a Deployments collection. This call returns one page. Use getDeploymentsPages to read subsequent pages. */
export const makeGetDeployments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getDeploymentsOperation()),
  );

/** Gets a documentation part. */
export const makeGetDocumentationPart = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getDocumentationPartOperation()),
  );

/** Gets documentation parts. */
export const makeGetDocumentationParts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getDocumentationPartsOperation()),
  );

/** Gets a documentation version. */
export const makeGetDocumentationVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getDocumentationVersionOperation()),
  );

/** Gets documentation versions. */
export const makeGetDocumentationVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getDocumentationVersionsOperation()),
  );

/** Represents a domain name that is contained in a simpler, more intuitive URL that can be called. */
export const makeGetDomainName = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getDomainNameOperation()),
  );

/** Represents a collection on DomainNameAccessAssociations resources. */
export const makeGetDomainNameAccessAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(
      getDomainNameAccessAssociationsOperation(),
    ),
  );

/** Represents a collection of DomainName resources. This call returns one page. Use getDomainNamesPages to read subsequent pages. */
export const makeGetDomainNames = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getDomainNamesOperation()),
  );

/** Exports a deployed version of a RestApi in a specified format. */
export const makeGetExport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getExportOperation()),
  );

/** Gets a GatewayResponse of a specified response type on the given RestApi. */
export const makeGetGatewayResponse = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getGatewayResponseOperation()),
  );

/** Gets the GatewayResponses collection on the given RestApi. If an API developer has not added any definitions for gateway responses, the result will be the API Gateway-generated default GatewayResponses collection for the supported response types. */
export const makeGetGatewayResponses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getGatewayResponsesOperation()),
  );

/** Get the integration settings. */
export const makeGetIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getIntegrationOperation()),
  );

/** Represents a get integration response. */
export const makeGetIntegrationResponse = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getIntegrationResponseOperation()),
  );

/** Describe an existing Method resource. */
export const makeGetMethod = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getMethodOperation()),
  );

/** Describes a MethodResponse resource. */
export const makeGetMethodResponse = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getMethodResponseOperation()),
  );

/** Describes an existing model defined for a RestApi resource. */
export const makeGetModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getModelOperation()),
  );

/** Generates a sample mapping template that can be used to transform a payload into the structure of a model. */
export const makeGetModelTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getModelTemplateOperation()),
  );

/** Describes existing Models defined for a RestApi resource. This call returns one page. Use getModelsPages to read subsequent pages. */
export const makeGetModels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getModelsOperation()),
  );

/** Gets a RequestValidator of a given RestApi. */
export const makeGetRequestValidator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getRequestValidatorOperation()),
  );

/** Gets the RequestValidators collection of a given RestApi. */
export const makeGetRequestValidators = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getRequestValidatorsOperation()),
  );

/** Lists information about a resource. */
export const makeGetResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getResourceOperation()),
  );

/** Lists information about a collection of Resource resources. This call returns one page. Use getResourcesPages to read subsequent pages. */
export const makeGetResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getResourcesOperation()),
  );

/** Lists the RestApi resource in the collection. */
export const makeGetRestApi = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getRestApiOperation()),
  );

/** Lists the RestApis resources for your collection. This call returns one page. Use getRestApisPages to read subsequent pages. */
export const makeGetRestApis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getRestApisOperation()),
  );

/** Generates a client SDK for a RestApi and Stage. */
export const makeGetSdk = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getSdkOperation()),
  );

/** Gets an SDK type. */
export const makeGetSdkType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getSdkTypeOperation()),
  );

/** Gets SDK types */
export const makeGetSdkTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getSdkTypesOperation()),
  );

/** Gets information about a Stage resource. */
export const makeGetStage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getStageOperation()),
  );

/** Gets information about one or more Stage resources. */
export const makeGetStages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getStagesOperation()),
  );

/** Gets the Tags collection for a given resource. */
export const makeGetTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getTagsOperation()),
  );

/** Gets the usage data of a usage plan in a specified time interval. This call returns one page. Use getUsagePages to read subsequent pages. */
export const makeGetUsage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getUsageOperation()),
  );

/** Gets a usage plan of a given plan identifier. */
export const makeGetUsagePlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getUsagePlanOperation()),
  );

/** Gets a usage plan key of a given key identifier. */
export const makeGetUsagePlanKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getUsagePlanKeyOperation()),
  );

/** Gets all the usage plan keys representing the API keys added to a specified usage plan. This call returns one page. Use getUsagePlanKeysPages to read subsequent pages. */
export const makeGetUsagePlanKeys = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getUsagePlanKeysOperation()),
  );

/** Gets all the usage plans of the caller's account. This call returns one page. Use getUsagePlansPages to read subsequent pages. */
export const makeGetUsagePlans = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getUsagePlansOperation()),
  );

/** Gets a specified VPC link under the caller's account in a region. */
export const makeGetVpcLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getVpcLinkOperation()),
  );

/** Gets the VpcLinks collection under the caller's account in a selected region. This call returns one page. Use getVpcLinksPages to read subsequent pages. */
export const makeGetVpcLinks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getVpcLinksOperation()),
  );

/** Import API keys from an external source, such as a CSV-formatted file. */
export const makeImportApiKeys = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(importApiKeysOperation()),
  );

/** Imports documentation parts */
export const makeImportDocumentationParts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(importDocumentationPartsOperation()),
  );

/** A feature of the API Gateway control service for creating a new API from an external API definition file. */
export const makeImportRestApi = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(importRestApiOperation()),
  );

/** Creates a customization of a GatewayResponse of a specified response type and status code on the given RestApi. */
export const makePutGatewayResponse = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(putGatewayResponseOperation()),
  );

/** Sets up a method's integration. */
export const makePutIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(putIntegrationOperation()),
  );

/** Represents a put integration. */
export const makePutIntegrationResponse = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(putIntegrationResponseOperation()),
  );

/** Add a method to an existing Resource resource. */
export const makePutMethod = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(putMethodOperation()),
  );

/** Adds a MethodResponse to an existing Method resource. */
export const makePutMethodResponse = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(putMethodResponseOperation()),
  );

/** A feature of the API Gateway control service for updating an existing API with an input of external API definitions. The update can take the form of merging the supplied definition into the existing API or overwriting the existing API. */
export const makePutRestApi = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(putRestApiOperation()),
  );

/** Rejects a domain name access association with a private custom domain name. Success means AWS accepted the request. */
export const makeRejectDomainNameAccessAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(
      rejectDomainNameAccessAssociationOperation(),
    ),
  );

/** Adds or updates a tag on a given resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(tagResourceOperation()),
  );

/** Simulate the execution of an Authorizer in your RestApi with headers, parameters, and an incoming request body. */
export const makeTestInvokeAuthorizer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(testInvokeAuthorizerOperation()),
  );

/** Simulate the invocation of a Method in your RestApi with headers, parameters, and an incoming request body. */
export const makeTestInvokeMethod = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(testInvokeMethodOperation()),
  );

/** Removes a tag from a given resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(untagResourceOperation()),
  );

/** Changes information about the current Account resource. */
export const makeUpdateAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateAccountOperation()),
  );

/** Changes information about an ApiKey resource. */
export const makeUpdateApiKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateApiKeyOperation()),
  );

/** Updates an existing Authorizer resource. For a JWT authorizer, the only JWT patch operation is replace on the path /jwtConfiguration. Its value is the complete configuration as a JSON string in the JwtConfigurationInput shape. This replaces the entire configuration; nothing from the previous configuration is retained. A replace operation on the path /type is supported in both directions. */
export const makeUpdateAuthorizer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateAuthorizerOperation()),
  );

/** Changes information about the BasePathMapping resource. */
export const makeUpdateBasePathMapping = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateBasePathMappingOperation()),
  );

/** Changes information about an ClientCertificate resource. */
export const makeUpdateClientCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateClientCertificateOperation()),
  );

/** Changes information about a Deployment resource. */
export const makeUpdateDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateDeploymentOperation()),
  );

/** Updates a documentation part. */
export const makeUpdateDocumentationPart = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateDocumentationPartOperation()),
  );

/** Updates a documentation version. */
export const makeUpdateDocumentationVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateDocumentationVersionOperation()),
  );

/** Changes information about the DomainName resource. */
export const makeUpdateDomainName = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateDomainNameOperation()),
  );

/** Updates a GatewayResponse of a specified response type on the given RestApi. */
export const makeUpdateGatewayResponse = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateGatewayResponseOperation()),
  );

/** Represents an update integration. */
export const makeUpdateIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateIntegrationOperation()),
  );

/** Represents an update integration response. */
export const makeUpdateIntegrationResponse = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateIntegrationResponseOperation()),
  );

/** Updates an existing Method resource. */
export const makeUpdateMethod = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateMethodOperation()),
  );

/** Updates an existing MethodResponse resource. */
export const makeUpdateMethodResponse = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateMethodResponseOperation()),
  );

/** Changes information about a model. The maximum size of the model is 400 KB. */
export const makeUpdateModel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateModelOperation()),
  );

/** Updates a RequestValidator of a given RestApi. */
export const makeUpdateRequestValidator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateRequestValidatorOperation()),
  );

/** Changes information about a Resource resource. */
export const makeUpdateResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateResourceOperation()),
  );

/** Changes information about the specified API. */
export const makeUpdateRestApi = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateRestApiOperation()),
  );

/** Changes information about a Stage resource. */
export const makeUpdateStage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateStageOperation()),
  );

/** Grants a temporary extension to the remaining quota of a usage plan associated with a specified API key. */
export const makeUpdateUsage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateUsageOperation()),
  );

/** Updates a usage plan of a given plan Id. */
export const makeUpdateUsagePlan = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateUsagePlanOperation()),
  );

/** Updates an existing VpcLink of a specified identifier. */
export const makeUpdateVpcLink = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateVpcLinkOperation()),
  );

/** The makeAPIGatewayClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAPIGatewayClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(apiGatewayService);
  const bindOperationPages = aws.bindOperationPages(apiGatewayService);
  const getApiKeysOperationDefinition = getApiKeysOperation();
  const getBasePathMappingsOperationDefinition = getBasePathMappingsOperation();
  const getClientCertificatesOperationDefinition =
    getClientCertificatesOperation();
  const getDeploymentsOperationDefinition = getDeploymentsOperation();
  const getDomainNamesOperationDefinition = getDomainNamesOperation();
  const getModelsOperationDefinition = getModelsOperation();
  const getResourcesOperationDefinition = getResourcesOperation();
  const getRestApisOperationDefinition = getRestApisOperation();
  const getUsageOperationDefinition = getUsageOperation();
  const getUsagePlanKeysOperationDefinition = getUsagePlanKeysOperation();
  const getUsagePlansOperationDefinition = getUsagePlansOperation();
  const getVpcLinksOperationDefinition = getVpcLinksOperation();
  return {
    /** Create an ApiKey resource. */
    createApiKey: bindOperation(createApiKeyOperation()),
    /** Adds a new Authorizer resource to an existing RestApi resource. */
    createAuthorizer: bindOperation(createAuthorizerOperation()),
    /** Creates a new BasePathMapping resource. */
    createBasePathMapping: bindOperation(createBasePathMappingOperation()),
    /** Creates a Deployment resource, which makes a specified RestApi callable over the internet. */
    createDeployment: bindOperation(createDeploymentOperation()),
    /** Creates a documentation part. */
    createDocumentationPart: bindOperation(createDocumentationPartOperation()),
    /** Creates a documentation version */
    createDocumentationVersion: bindOperation(
      createDocumentationVersionOperation(),
    ),
    /** Creates a new domain name. */
    createDomainName: bindOperation(createDomainNameOperation()),
    /** Creates a domain name access association resource between an access association source and a private custom domain name. */
    createDomainNameAccessAssociation: bindOperation(
      createDomainNameAccessAssociationOperation(),
    ),
    /** Adds a new Model resource to an existing RestApi resource. */
    createModel: bindOperation(createModelOperation()),
    /** Creates a RequestValidator of a given RestApi. */
    createRequestValidator: bindOperation(createRequestValidatorOperation()),
    /** Creates a Resource resource. */
    createResource: bindOperation(createResourceOperation()),
    /** Creates a new RestApi resource. */
    createRestApi: bindOperation(createRestApiOperation()),
    /** Creates a new Stage resource that references a pre-existing Deployment for the API. */
    createStage: bindOperation(createStageOperation()),
    /** Creates a usage plan with the throttle and quota limits, as well as the associated API stages, specified in the payload. */
    createUsagePlan: bindOperation(createUsagePlanOperation()),
    /** Creates a usage plan key for adding an existing API key to a usage plan. */
    createUsagePlanKey: bindOperation(createUsagePlanKeyOperation()),
    /** Creates a VPC link, under the caller's account in a selected region, in an asynchronous operation that typically takes 2-4 minutes to complete and become operational. The caller must have permissions to create and update VPC Endpoint services. */
    createVpcLink: bindOperation(createVpcLinkOperation()),
    /** Deletes the ApiKey resource. Success means AWS accepted the request. */
    deleteApiKey: bindOperation(deleteApiKeyOperation()),
    /** Deletes an existing Authorizer resource. Success means AWS accepted the request. */
    deleteAuthorizer: bindOperation(deleteAuthorizerOperation()),
    /** Deletes the BasePathMapping resource. Success means AWS accepted the request. */
    deleteBasePathMapping: bindOperation(deleteBasePathMappingOperation()),
    /** Deletes the ClientCertificate resource. Success means AWS accepted the request. */
    deleteClientCertificate: bindOperation(deleteClientCertificateOperation()),
    /** Deletes a Deployment resource. Deleting a deployment will only succeed if there are no Stage resources associated with it. Success means AWS accepted the request. */
    deleteDeployment: bindOperation(deleteDeploymentOperation()),
    /** Deletes a documentation part Success means AWS accepted the request. */
    deleteDocumentationPart: bindOperation(deleteDocumentationPartOperation()),
    /** Deletes a documentation version. Success means AWS accepted the request. */
    deleteDocumentationVersion: bindOperation(
      deleteDocumentationVersionOperation(),
    ),
    /** Deletes the DomainName resource. Success means AWS accepted the request. */
    deleteDomainName: bindOperation(deleteDomainNameOperation()),
    /** Deletes the DomainNameAccessAssociation resource. Success means AWS accepted the request. */
    deleteDomainNameAccessAssociation: bindOperation(
      deleteDomainNameAccessAssociationOperation(),
    ),
    /** Clears any customization of a GatewayResponse of a specified response type on the given RestApi and resets it with the default settings. Success means AWS accepted the request. */
    deleteGatewayResponse: bindOperation(deleteGatewayResponseOperation()),
    /** Represents a delete integration. Success means AWS accepted the request. */
    deleteIntegration: bindOperation(deleteIntegrationOperation()),
    /** Represents a delete integration response. Success means AWS accepted the request. */
    deleteIntegrationResponse: bindOperation(
      deleteIntegrationResponseOperation(),
    ),
    /** Deletes an existing Method resource. Success means AWS accepted the request. */
    deleteMethod: bindOperation(deleteMethodOperation()),
    /** Deletes an existing MethodResponse resource. Success means AWS accepted the request. */
    deleteMethodResponse: bindOperation(deleteMethodResponseOperation()),
    /** Deletes a model. Success means AWS accepted the request. */
    deleteModel: bindOperation(deleteModelOperation()),
    /** Deletes a RequestValidator of a given RestApi. Success means AWS accepted the request. */
    deleteRequestValidator: bindOperation(deleteRequestValidatorOperation()),
    /** Deletes a Resource resource. Success means AWS accepted the request. */
    deleteResource: bindOperation(deleteResourceOperation()),
    /** Deletes the specified API. Success means AWS accepted the request. */
    deleteRestApi: bindOperation(deleteRestApiOperation()),
    /** Deletes a Stage resource. Success means AWS accepted the request. */
    deleteStage: bindOperation(deleteStageOperation()),
    /** Deletes a usage plan of a given plan Id. Success means AWS accepted the request. */
    deleteUsagePlan: bindOperation(deleteUsagePlanOperation()),
    /** Deletes a usage plan key and remove the underlying API key from the associated usage plan. Success means AWS accepted the request. */
    deleteUsagePlanKey: bindOperation(deleteUsagePlanKeyOperation()),
    /** Deletes an existing VpcLink of a specified identifier. Success means AWS accepted the request. */
    deleteVpcLink: bindOperation(deleteVpcLinkOperation()),
    /** Flushes all authorizer cache entries on a stage. Success means AWS accepted the request. */
    flushStageAuthorizersCache: bindOperation(
      flushStageAuthorizersCacheOperation(),
    ),
    /** Flushes a stage's cache. Success means AWS accepted the request. */
    flushStageCache: bindOperation(flushStageCacheOperation()),
    /** Generates a ClientCertificate resource. */
    generateClientCertificate: bindOperation(
      generateClientCertificateOperation(),
    ),
    /** Gets information about the current Account resource. */
    getAccount: bindOperation(getAccountOperation()),
    /** Gets information about the current ApiKey resource. */
    getApiKey: bindOperation(getApiKeyOperation()),
    /** Gets information about the current ApiKeys resource. This call returns one page. Use getApiKeysPages to read subsequent pages. */
    getApiKeys: bindOperation(getApiKeysOperationDefinition),
    /** Describe an existing Authorizer resource. */
    getAuthorizer: bindOperation(getAuthorizerOperation()),
    /** Describe an existing Authorizers resource. */
    getAuthorizers: bindOperation(getAuthorizersOperation()),
    /** Describe a BasePathMapping resource. */
    getBasePathMapping: bindOperation(getBasePathMappingOperation()),
    /** Represents a collection of BasePathMapping resources. This call returns one page. Use getBasePathMappingsPages to read subsequent pages. */
    getBasePathMappings: bindOperation(getBasePathMappingsOperationDefinition),
    /** Gets information about the current ClientCertificate resource. */
    getClientCertificate: bindOperation(getClientCertificateOperation()),
    /** Gets a collection of ClientCertificate resources. This call returns one page. Use getClientCertificatesPages to read subsequent pages. */
    getClientCertificates: bindOperation(
      getClientCertificatesOperationDefinition,
    ),
    /** Gets information about a Deployment resource. */
    getDeployment: bindOperation(getDeploymentOperation()),
    /** Gets information about a Deployments collection. This call returns one page. Use getDeploymentsPages to read subsequent pages. */
    getDeployments: bindOperation(getDeploymentsOperationDefinition),
    /** Gets a documentation part. */
    getDocumentationPart: bindOperation(getDocumentationPartOperation()),
    /** Gets documentation parts. */
    getDocumentationParts: bindOperation(getDocumentationPartsOperation()),
    /** Gets a documentation version. */
    getDocumentationVersion: bindOperation(getDocumentationVersionOperation()),
    /** Gets documentation versions. */
    getDocumentationVersions: bindOperation(
      getDocumentationVersionsOperation(),
    ),
    /** Represents a domain name that is contained in a simpler, more intuitive URL that can be called. */
    getDomainName: bindOperation(getDomainNameOperation()),
    /** Represents a collection on DomainNameAccessAssociations resources. */
    getDomainNameAccessAssociations: bindOperation(
      getDomainNameAccessAssociationsOperation(),
    ),
    /** Represents a collection of DomainName resources. This call returns one page. Use getDomainNamesPages to read subsequent pages. */
    getDomainNames: bindOperation(getDomainNamesOperationDefinition),
    /** Exports a deployed version of a RestApi in a specified format. */
    getExport: bindOperation(getExportOperation()),
    /** Gets a GatewayResponse of a specified response type on the given RestApi. */
    getGatewayResponse: bindOperation(getGatewayResponseOperation()),
    /** Gets the GatewayResponses collection on the given RestApi. If an API developer has not added any definitions for gateway responses, the result will be the API Gateway-generated default GatewayResponses collection for the supported response types. */
    getGatewayResponses: bindOperation(getGatewayResponsesOperation()),
    /** Get the integration settings. */
    getIntegration: bindOperation(getIntegrationOperation()),
    /** Represents a get integration response. */
    getIntegrationResponse: bindOperation(getIntegrationResponseOperation()),
    /** Describe an existing Method resource. */
    getMethod: bindOperation(getMethodOperation()),
    /** Describes a MethodResponse resource. */
    getMethodResponse: bindOperation(getMethodResponseOperation()),
    /** Describes an existing model defined for a RestApi resource. */
    getModel: bindOperation(getModelOperation()),
    /** Generates a sample mapping template that can be used to transform a payload into the structure of a model. */
    getModelTemplate: bindOperation(getModelTemplateOperation()),
    /** Describes existing Models defined for a RestApi resource. This call returns one page. Use getModelsPages to read subsequent pages. */
    getModels: bindOperation(getModelsOperationDefinition),
    /** Gets a RequestValidator of a given RestApi. */
    getRequestValidator: bindOperation(getRequestValidatorOperation()),
    /** Gets the RequestValidators collection of a given RestApi. */
    getRequestValidators: bindOperation(getRequestValidatorsOperation()),
    /** Lists information about a resource. */
    getResource: bindOperation(getResourceOperation()),
    /** Lists information about a collection of Resource resources. This call returns one page. Use getResourcesPages to read subsequent pages. */
    getResources: bindOperation(getResourcesOperationDefinition),
    /** Lists the RestApi resource in the collection. */
    getRestApi: bindOperation(getRestApiOperation()),
    /** Lists the RestApis resources for your collection. This call returns one page. Use getRestApisPages to read subsequent pages. */
    getRestApis: bindOperation(getRestApisOperationDefinition),
    /** Generates a client SDK for a RestApi and Stage. */
    getSdk: bindOperation(getSdkOperation()),
    /** Gets an SDK type. */
    getSdkType: bindOperation(getSdkTypeOperation()),
    /** Gets SDK types */
    getSdkTypes: bindOperation(getSdkTypesOperation()),
    /** Gets information about a Stage resource. */
    getStage: bindOperation(getStageOperation()),
    /** Gets information about one or more Stage resources. */
    getStages: bindOperation(getStagesOperation()),
    /** Gets the Tags collection for a given resource. */
    getTags: bindOperation(getTagsOperation()),
    /** Gets the usage data of a usage plan in a specified time interval. This call returns one page. Use getUsagePages to read subsequent pages. */
    getUsage: bindOperation(getUsageOperationDefinition),
    /** Gets a usage plan of a given plan identifier. */
    getUsagePlan: bindOperation(getUsagePlanOperation()),
    /** Gets a usage plan key of a given key identifier. */
    getUsagePlanKey: bindOperation(getUsagePlanKeyOperation()),
    /** Gets all the usage plan keys representing the API keys added to a specified usage plan. This call returns one page. Use getUsagePlanKeysPages to read subsequent pages. */
    getUsagePlanKeys: bindOperation(getUsagePlanKeysOperationDefinition),
    /** Gets all the usage plans of the caller's account. This call returns one page. Use getUsagePlansPages to read subsequent pages. */
    getUsagePlans: bindOperation(getUsagePlansOperationDefinition),
    /** Gets a specified VPC link under the caller's account in a region. */
    getVpcLink: bindOperation(getVpcLinkOperation()),
    /** Gets the VpcLinks collection under the caller's account in a selected region. This call returns one page. Use getVpcLinksPages to read subsequent pages. */
    getVpcLinks: bindOperation(getVpcLinksOperationDefinition),
    /** Import API keys from an external source, such as a CSV-formatted file. */
    importApiKeys: bindOperation(importApiKeysOperation()),
    /** Imports documentation parts */
    importDocumentationParts: bindOperation(
      importDocumentationPartsOperation(),
    ),
    /** A feature of the API Gateway control service for creating a new API from an external API definition file. */
    importRestApi: bindOperation(importRestApiOperation()),
    /** Creates a customization of a GatewayResponse of a specified response type and status code on the given RestApi. */
    putGatewayResponse: bindOperation(putGatewayResponseOperation()),
    /** Sets up a method's integration. */
    putIntegration: bindOperation(putIntegrationOperation()),
    /** Represents a put integration. */
    putIntegrationResponse: bindOperation(putIntegrationResponseOperation()),
    /** Add a method to an existing Resource resource. */
    putMethod: bindOperation(putMethodOperation()),
    /** Adds a MethodResponse to an existing Method resource. */
    putMethodResponse: bindOperation(putMethodResponseOperation()),
    /** A feature of the API Gateway control service for updating an existing API with an input of external API definitions. The update can take the form of merging the supplied definition into the existing API or overwriting the existing API. */
    putRestApi: bindOperation(putRestApiOperation()),
    /** Rejects a domain name access association with a private custom domain name. Success means AWS accepted the request. */
    rejectDomainNameAccessAssociation: bindOperation(
      rejectDomainNameAccessAssociationOperation(),
    ),
    /** Adds or updates a tag on a given resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Simulate the execution of an Authorizer in your RestApi with headers, parameters, and an incoming request body. */
    testInvokeAuthorizer: bindOperation(testInvokeAuthorizerOperation()),
    /** Simulate the invocation of a Method in your RestApi with headers, parameters, and an incoming request body. */
    testInvokeMethod: bindOperation(testInvokeMethodOperation()),
    /** Removes a tag from a given resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Changes information about the current Account resource. */
    updateAccount: bindOperation(updateAccountOperation()),
    /** Changes information about an ApiKey resource. */
    updateApiKey: bindOperation(updateApiKeyOperation()),
    /** Updates an existing Authorizer resource. For a JWT authorizer, the only JWT patch operation is replace on the path /jwtConfiguration. Its value is the complete configuration as a JSON string in the JwtConfigurationInput shape. This replaces the entire configuration; nothing from the previous configuration is retained. A replace operation on the path /type is supported in both directions. */
    updateAuthorizer: bindOperation(updateAuthorizerOperation()),
    /** Changes information about the BasePathMapping resource. */
    updateBasePathMapping: bindOperation(updateBasePathMappingOperation()),
    /** Changes information about an ClientCertificate resource. */
    updateClientCertificate: bindOperation(updateClientCertificateOperation()),
    /** Changes information about a Deployment resource. */
    updateDeployment: bindOperation(updateDeploymentOperation()),
    /** Updates a documentation part. */
    updateDocumentationPart: bindOperation(updateDocumentationPartOperation()),
    /** Updates a documentation version. */
    updateDocumentationVersion: bindOperation(
      updateDocumentationVersionOperation(),
    ),
    /** Changes information about the DomainName resource. */
    updateDomainName: bindOperation(updateDomainNameOperation()),
    /** Updates a GatewayResponse of a specified response type on the given RestApi. */
    updateGatewayResponse: bindOperation(updateGatewayResponseOperation()),
    /** Represents an update integration. */
    updateIntegration: bindOperation(updateIntegrationOperation()),
    /** Represents an update integration response. */
    updateIntegrationResponse: bindOperation(
      updateIntegrationResponseOperation(),
    ),
    /** Updates an existing Method resource. */
    updateMethod: bindOperation(updateMethodOperation()),
    /** Updates an existing MethodResponse resource. */
    updateMethodResponse: bindOperation(updateMethodResponseOperation()),
    /** Changes information about a model. The maximum size of the model is 400 KB. */
    updateModel: bindOperation(updateModelOperation()),
    /** Updates a RequestValidator of a given RestApi. */
    updateRequestValidator: bindOperation(updateRequestValidatorOperation()),
    /** Changes information about a Resource resource. */
    updateResource: bindOperation(updateResourceOperation()),
    /** Changes information about the specified API. */
    updateRestApi: bindOperation(updateRestApiOperation()),
    /** Changes information about a Stage resource. */
    updateStage: bindOperation(updateStageOperation()),
    /** Grants a temporary extension to the remaining quota of a usage plan associated with a specified API key. */
    updateUsage: bindOperation(updateUsageOperation()),
    /** Updates a usage plan of a given plan Id. */
    updateUsagePlan: bindOperation(updateUsagePlanOperation()),
    /** Updates an existing VpcLink of a specified identifier. */
    updateVpcLink: bindOperation(updateVpcLinkOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getApiKeysPages: bindOperationPages(getApiKeysOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getBasePathMappingsPages: bindOperationPages(
      getBasePathMappingsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getClientCertificatesPages: bindOperationPages(
      getClientCertificatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getDeploymentsPages: bindOperationPages(getDeploymentsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getDomainNamesPages: bindOperationPages(getDomainNamesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getModelsPages: bindOperationPages(getModelsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getResourcesPages: bindOperationPages(getResourcesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getRestApisPages: bindOperationPages(getRestApisOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getUsagePages: bindOperationPages(getUsageOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getUsagePlanKeysPages: bindOperationPages(
      getUsagePlanKeysOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getUsagePlansPages: bindOperationPages(getUsagePlansOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getVpcLinksPages: bindOperationPages(getVpcLinksOperationDefinition),
  };
});
