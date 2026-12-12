import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import {
  awsHttpBlobBody,
  awsHttpBlobRequest,
  awsHttpQueryParams,
} from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as FxSchema from "effect/Schema";
import * as FxStruct from "effect/Struct";
import * as Schemas from "./schemas.js";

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
  schema: Schemas.BadRequestException,
};

const apiGatewayErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas.ConflictException,
};

const apiGatewayErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas.LimitExceededException,
};

const apiGatewayErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas.NotFoundException,
};

const apiGatewayErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas.TooManyRequestsException,
};

const apiGatewayErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: Schemas.UnauthorizedException,
};

const apiGatewayErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas.ServiceUnavailableException,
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
      payload: Schemas.CreateApiKeyRequest.mapFields(
        FxStruct.pick([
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
    input: Schemas.CreateApiKeyRequest,
    output: Schemas.CreateApiKeyResponseContent,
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
      params: Schemas.CreateAuthorizerRequest.mapFields(
        FxStruct.pick(["restApiId"]),
      ),
      payload: Schemas.CreateAuthorizerRequest.mapFields(
        FxStruct.pick([
          "identitySource",
          "identityValidationExpression",
          "authorizerUri",
          "authorizerCredentials",
          "authorizerResultTtlInSeconds",
          "name",
          "providerARNs",
          "type",
          "authType",
        ]),
      ),
    },
    input: Schemas.CreateAuthorizerRequest,
    output: Schemas.CreateAuthorizerResponseContent,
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
      params: Schemas.CreateBasePathMappingRequest.mapFields(
        FxStruct.pick(["domainName"]),
      ),
      query: Schemas.CreateBasePathMappingRequest.mapFields(
        FxStruct.pick(["domainNameId"]),
      ),
      payload: Schemas.CreateBasePathMappingRequest.mapFields(
        FxStruct.pick(["basePath", "stage", "restApiId"]),
      ),
    },
    input: Schemas.CreateBasePathMappingRequest,
    output: Schemas.CreateBasePathMappingResponseContent,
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
      params: Schemas.CreateDeploymentRequest.mapFields(
        FxStruct.pick(["restApiId"]),
      ),
      payload: Schemas.CreateDeploymentRequest.mapFields(
        FxStruct.pick([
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
    input: Schemas.CreateDeploymentRequest,
    output: Schemas.CreateDeploymentResponseContent,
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
      params: Schemas.CreateDocumentationPartRequest.mapFields(
        FxStruct.pick(["restApiId"]),
      ),
      payload: Schemas.CreateDocumentationPartRequest.mapFields(
        FxStruct.pick(["location", "properties"]),
      ),
    },
    input: Schemas.CreateDocumentationPartRequest,
    output: Schemas.CreateDocumentationPartResponseContent,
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
      params: Schemas.CreateDocumentationVersionRequest.mapFields(
        FxStruct.pick(["restApiId"]),
      ),
      payload: Schemas.CreateDocumentationVersionRequest.mapFields(
        FxStruct.pick(["stageName", "documentationVersion", "description"]),
      ),
    },
    input: Schemas.CreateDocumentationVersionRequest,
    output: Schemas.CreateDocumentationVersionResponseContent,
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
      payload: Schemas.CreateDomainNameRequest.mapFields(
        FxStruct.pick([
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
    input: Schemas.CreateDomainNameRequest,
    output: Schemas.CreateDomainNameResponseContent,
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
      payload: Schemas.CreateDomainNameAccessAssociationRequest.mapFields(
        FxStruct.pick([
          "accessAssociationSourceType",
          "domainNameArn",
          "accessAssociationSource",
          "tags",
        ]),
      ),
    },
    input: Schemas.CreateDomainNameAccessAssociationRequest,
    output: Schemas.CreateDomainNameAccessAssociationResponseContent,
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
      params: Schemas.CreateModelRequest.mapFields(
        FxStruct.pick(["restApiId"]),
      ),
      payload: Schemas.CreateModelRequest.mapFields(
        FxStruct.pick(["schema", "name", "description", "contentType"]),
      ),
    },
    input: Schemas.CreateModelRequest,
    output: Schemas.CreateModelResponseContent,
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
      params: Schemas.CreateRequestValidatorRequest.mapFields(
        FxStruct.pick(["restApiId"]),
      ),
      payload: Schemas.CreateRequestValidatorRequest.mapFields(
        FxStruct.pick([
          "validateRequestBody",
          "name",
          "validateRequestParameters",
        ]),
      ),
    },
    input: Schemas.CreateRequestValidatorRequest,
    output: Schemas.CreateRequestValidatorResponseContent,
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
      params: Schemas.CreateResourceRequest.mapFields(
        FxStruct.pick(["restApiId", "parentId"]),
      ),
      payload: Schemas.CreateResourceRequest.mapFields(
        FxStruct.pick(["pathPart"]),
      ),
    },
    input: Schemas.CreateResourceRequest,
    output: Schemas.CreateResourceResponseContent,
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
      payload: Schemas.CreateRestApiRequest.mapFields(
        FxStruct.pick([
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
    input: Schemas.CreateRestApiRequest,
    output: Schemas.CreateRestApiResponseContent,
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
      params: Schemas.CreateStageRequest.mapFields(
        FxStruct.pick(["restApiId"]),
      ),
      payload: Schemas.CreateStageRequest.mapFields(
        FxStruct.pick([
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
    input: Schemas.CreateStageRequest,
    output: Schemas.CreateStageResponseContent,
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
      payload: Schemas.CreateUsagePlanRequest.mapFields(
        FxStruct.pick([
          "throttle",
          "quota",
          "name",
          "description",
          "apiStages",
          "tags",
        ]),
      ),
    },
    input: Schemas.CreateUsagePlanRequest,
    output: Schemas.CreateUsagePlanResponseContent,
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
      params: Schemas.CreateUsagePlanKeyRequest.mapFields(
        FxStruct.pick(["usagePlanId"]),
      ),
      payload: Schemas.CreateUsagePlanKeyRequest.mapFields(
        FxStruct.pick(["keyId", "keyType"]),
      ),
    },
    input: Schemas.CreateUsagePlanKeyRequest,
    output: Schemas.CreateUsagePlanKeyResponseContent,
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
      payload: Schemas.CreateVpcLinkRequest.mapFields(
        FxStruct.pick(["name", "description", "targetArns", "tags"]),
      ),
    },
    input: Schemas.CreateVpcLinkRequest,
    output: Schemas.CreateVpcLinkResponseContent,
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
      params: Schemas.DeleteApiKeyRequest.mapFields(FxStruct.pick(["apiKey"])),
    },
    input: Schemas.DeleteApiKeyRequest,
    output: HttpApiSchema.Empty(202),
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
      params: Schemas.DeleteAuthorizerRequest.mapFields(
        FxStruct.pick(["authorizerId", "restApiId"]),
      ),
    },
    input: Schemas.DeleteAuthorizerRequest,
    output: HttpApiSchema.Empty(202),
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
      params: Schemas.DeleteBasePathMappingRequest.mapFields(
        FxStruct.pick(["basePath", "domainName"]),
      ),
      query: Schemas.DeleteBasePathMappingRequest.mapFields(
        FxStruct.pick(["domainNameId"]),
      ),
    },
    input: Schemas.DeleteBasePathMappingRequest,
    output: HttpApiSchema.Empty(202),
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
      params: Schemas.DeleteClientCertificateRequest.mapFields(
        FxStruct.pick(["clientCertificateId"]),
      ),
    },
    input: Schemas.DeleteClientCertificateRequest,
    output: HttpApiSchema.Empty(202),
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
      params: Schemas.DeleteDeploymentRequest.mapFields(
        FxStruct.pick(["restApiId", "deploymentId"]),
      ),
    },
    input: Schemas.DeleteDeploymentRequest,
    output: HttpApiSchema.Empty(202),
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
      params: Schemas.DeleteDocumentationPartRequest.mapFields(
        FxStruct.pick(["restApiId", "documentationPartId"]),
      ),
    },
    input: Schemas.DeleteDocumentationPartRequest,
    output: HttpApiSchema.Empty(202),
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
      params: Schemas.DeleteDocumentationVersionRequest.mapFields(
        FxStruct.pick(["restApiId", "documentationVersion"]),
      ),
    },
    input: Schemas.DeleteDocumentationVersionRequest,
    output: HttpApiSchema.Empty(202),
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
      params: Schemas.DeleteDomainNameRequest.mapFields(
        FxStruct.pick(["domainName"]),
      ),
      query: Schemas.DeleteDomainNameRequest.mapFields(
        FxStruct.pick(["domainNameId"]),
      ),
    },
    input: Schemas.DeleteDomainNameRequest,
    output: HttpApiSchema.Empty(202),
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
      params: Schemas.DeleteDomainNameAccessAssociationRequest.mapFields(
        FxStruct.pick(["domainNameAccessAssociationArn"]),
      ),
    },
    input: Schemas.DeleteDomainNameAccessAssociationRequest,
    output: HttpApiSchema.Empty(202),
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
      params: Schemas.DeleteGatewayResponseRequest.mapFields(
        FxStruct.pick(["responseType", "restApiId"]),
      ),
    },
    input: Schemas.DeleteGatewayResponseRequest,
    output: HttpApiSchema.Empty(202),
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
      params: Schemas.DeleteIntegrationRequest.mapFields(
        FxStruct.pick(["resourceId", "restApiId", "httpMethod"]),
      ),
    },
    input: Schemas.DeleteIntegrationRequest,
    output: HttpApiSchema.Empty(204),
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
      params: Schemas.DeleteIntegrationResponseRequest.mapFields(
        FxStruct.pick(["resourceId", "restApiId", "httpMethod", "statusCode"]),
      ),
    },
    input: Schemas.DeleteIntegrationResponseRequest,
    output: HttpApiSchema.Empty(204),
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
      params: Schemas.DeleteMethodRequest.mapFields(
        FxStruct.pick(["resourceId", "restApiId", "httpMethod"]),
      ),
    },
    input: Schemas.DeleteMethodRequest,
    output: HttpApiSchema.Empty(204),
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
      params: Schemas.DeleteMethodResponseRequest.mapFields(
        FxStruct.pick(["resourceId", "restApiId", "httpMethod", "statusCode"]),
      ),
    },
    input: Schemas.DeleteMethodResponseRequest,
    output: HttpApiSchema.Empty(204),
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
      params: Schemas.DeleteModelRequest.mapFields(
        FxStruct.pick(["modelName", "restApiId"]),
      ),
    },
    input: Schemas.DeleteModelRequest,
    output: HttpApiSchema.Empty(202),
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
      params: Schemas.DeleteRequestValidatorRequest.mapFields(
        FxStruct.pick(["requestValidatorId", "restApiId"]),
      ),
    },
    input: Schemas.DeleteRequestValidatorRequest,
    output: HttpApiSchema.Empty(202),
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
      params: Schemas.DeleteResourceRequest.mapFields(
        FxStruct.pick(["resourceId", "restApiId"]),
      ),
    },
    input: Schemas.DeleteResourceRequest,
    output: HttpApiSchema.Empty(202),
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
      params: Schemas.DeleteRestApiRequest.mapFields(
        FxStruct.pick(["restApiId"]),
      ),
    },
    input: Schemas.DeleteRestApiRequest,
    output: HttpApiSchema.Empty(202),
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
      params: Schemas.DeleteStageRequest.mapFields(
        FxStruct.pick(["stageName", "restApiId"]),
      ),
    },
    input: Schemas.DeleteStageRequest,
    output: HttpApiSchema.Empty(202),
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
      params: Schemas.DeleteUsagePlanRequest.mapFields(
        FxStruct.pick(["usagePlanId"]),
      ),
    },
    input: Schemas.DeleteUsagePlanRequest,
    output: HttpApiSchema.Empty(202),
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
      params: Schemas.DeleteUsagePlanKeyRequest.mapFields(
        FxStruct.pick(["usagePlanId", "keyId"]),
      ),
    },
    input: Schemas.DeleteUsagePlanKeyRequest,
    output: HttpApiSchema.Empty(202),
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
      params: Schemas.DeleteVpcLinkRequest.mapFields(
        FxStruct.pick(["vpcLinkId"]),
      ),
    },
    input: Schemas.DeleteVpcLinkRequest,
    output: HttpApiSchema.Empty(202),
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
      params: Schemas.FlushStageAuthorizersCacheRequest.mapFields(
        FxStruct.pick(["stageName", "restApiId"]),
      ),
    },
    input: Schemas.FlushStageAuthorizersCacheRequest,
    output: HttpApiSchema.Empty(202),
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
      params: Schemas.FlushStageCacheRequest.mapFields(
        FxStruct.pick(["stageName", "restApiId"]),
      ),
    },
    input: Schemas.FlushStageCacheRequest,
    output: HttpApiSchema.Empty(202),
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
      payload: Schemas.GenerateClientCertificateRequest.mapFields(
        FxStruct.pick(["description", "tags"]),
      ),
    },
    input: Schemas.GenerateClientCertificateRequest,
    output: Schemas.GenerateClientCertificateResponseContent,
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
    input: Schemas.GetAccountRequest,
    output: Schemas.GetAccountResponseContent,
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
      params: Schemas.GetApiKeyRequest.mapFields(FxStruct.pick(["apiKey"])),
      query: Schemas.GetApiKeyRequest.mapFields(
        FxStruct.pick(["includeValue"]),
      ),
    },
    input: Schemas.GetApiKeyRequest,
    output: Schemas.GetApiKeyResponseContent,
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
      query: Schemas.GetApiKeysRequest.mapFields(
        FxStruct.pick([
          "includeValues",
          "limit",
          "customerId",
          "position",
          "nameQuery",
        ]),
      ).pipe(
        FxSchema.encodeKeys({
          nameQuery: "name",
        }),
      ),
    },
    input: Schemas.GetApiKeysRequest,
    output: Schemas.GetApiKeysResponseContent,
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
      params: Schemas.GetAuthorizerRequest.mapFields(
        FxStruct.pick(["authorizerId", "restApiId"]),
      ),
    },
    input: Schemas.GetAuthorizerRequest,
    output: Schemas.GetAuthorizerResponseContent,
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
      params: Schemas.GetAuthorizersRequest.mapFields(
        FxStruct.pick(["restApiId"]),
      ),
      query: Schemas.GetAuthorizersRequest.mapFields(
        FxStruct.pick(["limit", "position"]),
      ),
    },
    input: Schemas.GetAuthorizersRequest,
    output: Schemas.GetAuthorizersResponseContent,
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
      params: Schemas.GetBasePathMappingRequest.mapFields(
        FxStruct.pick(["basePath", "domainName"]),
      ),
      query: Schemas.GetBasePathMappingRequest.mapFields(
        FxStruct.pick(["domainNameId"]),
      ),
    },
    input: Schemas.GetBasePathMappingRequest,
    output: Schemas.GetBasePathMappingResponseContent,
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
      params: Schemas.GetBasePathMappingsRequest.mapFields(
        FxStruct.pick(["domainName"]),
      ),
      query: Schemas.GetBasePathMappingsRequest.mapFields(
        FxStruct.pick(["domainNameId", "limit", "position"]),
      ),
    },
    input: Schemas.GetBasePathMappingsRequest,
    output: Schemas.GetBasePathMappingsResponseContent,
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
      params: Schemas.GetClientCertificateRequest.mapFields(
        FxStruct.pick(["clientCertificateId"]),
      ),
    },
    input: Schemas.GetClientCertificateRequest,
    output: Schemas.GetClientCertificateResponseContent,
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
      query: Schemas.GetClientCertificatesRequest.mapFields(
        FxStruct.pick(["limit", "position"]),
      ),
    },
    input: Schemas.GetClientCertificatesRequest,
    output: Schemas.GetClientCertificatesResponseContent,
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
      params: Schemas.GetDeploymentRequest.mapFields(
        FxStruct.pick(["restApiId", "deploymentId"]),
      ),
      query: Schemas.GetDeploymentRequest.mapFields(FxStruct.pick(["embed"])),
    },
    input: Schemas.GetDeploymentRequest,
    output: Schemas.GetDeploymentResponseContent,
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
      params: Schemas.GetDeploymentsRequest.mapFields(
        FxStruct.pick(["restApiId"]),
      ),
      query: Schemas.GetDeploymentsRequest.mapFields(
        FxStruct.pick(["limit", "position"]),
      ),
    },
    input: Schemas.GetDeploymentsRequest,
    output: Schemas.GetDeploymentsResponseContent,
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
      params: Schemas.GetDocumentationPartRequest.mapFields(
        FxStruct.pick(["restApiId", "documentationPartId"]),
      ),
    },
    input: Schemas.GetDocumentationPartRequest,
    output: Schemas.GetDocumentationPartResponseContent,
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
      params: Schemas.GetDocumentationPartsRequest.mapFields(
        FxStruct.pick(["restApiId"]),
      ),
      query: Schemas.GetDocumentationPartsRequest.mapFields(
        FxStruct.pick([
          "locationStatus",
          "path",
          "limit",
          "nameQuery",
          "position",
          "type",
        ]),
      ).pipe(
        FxSchema.encodeKeys({
          nameQuery: "name",
        }),
      ),
    },
    input: Schemas.GetDocumentationPartsRequest,
    output: Schemas.GetDocumentationPartsResponseContent,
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
      params: Schemas.GetDocumentationVersionRequest.mapFields(
        FxStruct.pick(["restApiId", "documentationVersion"]),
      ),
    },
    input: Schemas.GetDocumentationVersionRequest,
    output: Schemas.GetDocumentationVersionResponseContent,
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
      params: Schemas.GetDocumentationVersionsRequest.mapFields(
        FxStruct.pick(["restApiId"]),
      ),
      query: Schemas.GetDocumentationVersionsRequest.mapFields(
        FxStruct.pick(["limit", "position"]),
      ),
    },
    input: Schemas.GetDocumentationVersionsRequest,
    output: Schemas.GetDocumentationVersionsResponseContent,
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
      params: Schemas.GetDomainNameRequest.mapFields(
        FxStruct.pick(["domainName"]),
      ),
      query: Schemas.GetDomainNameRequest.mapFields(
        FxStruct.pick(["domainNameId"]),
      ),
    },
    input: Schemas.GetDomainNameRequest,
    output: Schemas.GetDomainNameResponseContent,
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
      query: Schemas.GetDomainNameAccessAssociationsRequest.mapFields(
        FxStruct.pick(["resourceOwner", "limit", "position"]),
      ),
    },
    input: Schemas.GetDomainNameAccessAssociationsRequest,
    output: Schemas.GetDomainNameAccessAssociationsResponseContent,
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
      query: Schemas.GetDomainNamesRequest.mapFields(
        FxStruct.pick(["resourceOwner", "limit", "position"]),
      ),
    },
    input: Schemas.GetDomainNamesRequest,
    output: Schemas.GetDomainNamesResponseContent,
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
      params: Schemas.GetExportRequest.mapFields(
        FxStruct.pick(["stageName", "restApiId", "exportType"]),
      ),
      headers: Schemas.GetExportRequest.mapFields(
        FxStruct.pick(["accepts"]),
      ).pipe(
        FxSchema.encodeKeys({
          accepts: "Accept",
        }),
      ),
      query: awsHttpQueryParams(
        Schemas.GetExportRequest.mapFields(FxStruct.pick(["parameters"])),
        "parameters",
      ),
    },
    input: Schemas.GetExportRequest,
    output: Schemas.ExportResponse.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: awsHttpBlobBody("body", "application/octet-stream"),
          headers: {
            "content-type": FxSchema.toCodecStringTree(
              Schemas.ExportResponse.fields.contentType,
            ),
            "content-disposition": FxSchema.toCodecStringTree(
              Schemas.ExportResponse.fields.contentDisposition,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                "content-type": "contentType",
                "content-disposition": "contentDisposition",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["body"]),
            headers: FxStruct.renameKeys(value, {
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
      params: Schemas.GetGatewayResponseRequest.mapFields(
        FxStruct.pick(["responseType", "restApiId"]),
      ),
    },
    input: Schemas.GetGatewayResponseRequest,
    output: Schemas.GetGatewayResponseResponseContent,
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
      params: Schemas.GetGatewayResponsesRequest.mapFields(
        FxStruct.pick(["restApiId"]),
      ),
      query: Schemas.GetGatewayResponsesRequest.mapFields(
        FxStruct.pick(["limit", "position"]),
      ),
    },
    input: Schemas.GetGatewayResponsesRequest,
    output: Schemas.GetGatewayResponsesResponseContent,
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
      params: Schemas.GetIntegrationRequest.mapFields(
        FxStruct.pick(["resourceId", "restApiId", "httpMethod"]),
      ),
    },
    input: Schemas.GetIntegrationRequest,
    output: Schemas.GetIntegrationResponseContent,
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
      params: Schemas.GetIntegrationResponseRequest.mapFields(
        FxStruct.pick(["resourceId", "restApiId", "httpMethod", "statusCode"]),
      ),
    },
    input: Schemas.GetIntegrationResponseRequest,
    output: Schemas.GetIntegrationResponseResponseContent,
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
      params: Schemas.GetMethodRequest.mapFields(
        FxStruct.pick(["resourceId", "restApiId", "httpMethod"]),
      ),
    },
    input: Schemas.GetMethodRequest,
    output: Schemas.GetMethodResponseContent,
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
      params: Schemas.GetMethodResponseRequest.mapFields(
        FxStruct.pick(["resourceId", "restApiId", "httpMethod", "statusCode"]),
      ),
    },
    input: Schemas.GetMethodResponseRequest,
    output: Schemas.GetMethodResponseResponseContent,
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
      params: Schemas.GetModelRequest.mapFields(
        FxStruct.pick(["modelName", "restApiId"]),
      ),
      query: Schemas.GetModelRequest.mapFields(FxStruct.pick(["flatten"])),
    },
    input: Schemas.GetModelRequest,
    output: Schemas.GetModelResponseContent,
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
      params: Schemas.GetModelTemplateRequest.mapFields(
        FxStruct.pick(["modelName", "restApiId"]),
      ),
    },
    input: Schemas.GetModelTemplateRequest,
    output: Schemas.GetModelTemplateResponseContent,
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
      params: Schemas.GetModelsRequest.mapFields(FxStruct.pick(["restApiId"])),
      query: Schemas.GetModelsRequest.mapFields(
        FxStruct.pick(["limit", "position"]),
      ),
    },
    input: Schemas.GetModelsRequest,
    output: Schemas.GetModelsResponseContent,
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
      params: Schemas.GetRequestValidatorRequest.mapFields(
        FxStruct.pick(["requestValidatorId", "restApiId"]),
      ),
    },
    input: Schemas.GetRequestValidatorRequest,
    output: Schemas.GetRequestValidatorResponseContent,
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
      params: Schemas.GetRequestValidatorsRequest.mapFields(
        FxStruct.pick(["restApiId"]),
      ),
      query: Schemas.GetRequestValidatorsRequest.mapFields(
        FxStruct.pick(["limit", "position"]),
      ),
    },
    input: Schemas.GetRequestValidatorsRequest,
    output: Schemas.GetRequestValidatorsResponseContent,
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
      params: Schemas.GetResourceRequest.mapFields(
        FxStruct.pick(["resourceId", "restApiId"]),
      ),
      query: Schemas.GetResourceRequest.mapFields(FxStruct.pick(["embed"])),
    },
    input: Schemas.GetResourceRequest,
    output: Schemas.GetResourceResponseContent,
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
      params: Schemas.GetResourcesRequest.mapFields(
        FxStruct.pick(["restApiId"]),
      ),
      query: Schemas.GetResourcesRequest.mapFields(
        FxStruct.pick(["limit", "position", "embed"]),
      ),
    },
    input: Schemas.GetResourcesRequest,
    output: Schemas.GetResourcesResponseContent,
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
      params: Schemas.GetRestApiRequest.mapFields(FxStruct.pick(["restApiId"])),
    },
    input: Schemas.GetRestApiRequest,
    output: Schemas.GetRestApiResponseContent,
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
      query: Schemas.GetRestApisRequest.mapFields(
        FxStruct.pick(["limit", "position"]),
      ),
    },
    input: Schemas.GetRestApisRequest,
    output: Schemas.GetRestApisResponseContent,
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
      params: Schemas.GetSdkRequest.mapFields(
        FxStruct.pick(["stageName", "restApiId", "sdkType"]),
      ),
      query: awsHttpQueryParams(
        Schemas.GetSdkRequest.mapFields(FxStruct.pick(["parameters"])),
        "parameters",
      ),
    },
    input: Schemas.GetSdkRequest,
    output: Schemas.SdkResponse.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: awsHttpBlobBody("body", "application/octet-stream"),
          headers: {
            "content-type": FxSchema.toCodecStringTree(
              Schemas.SdkResponse.fields.contentType,
            ),
            "content-disposition": FxSchema.toCodecStringTree(
              Schemas.SdkResponse.fields.contentDisposition,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {
                "content-type": "contentType",
                "content-disposition": "contentDisposition",
              }),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["body"]),
            headers: FxStruct.renameKeys(value, {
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
      params: Schemas.GetSdkTypeRequest.mapFields(FxStruct.pick(["id"])),
    },
    input: Schemas.GetSdkTypeRequest,
    output: Schemas.GetSdkTypeResponseContent,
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
      query: Schemas.GetSdkTypesRequest.mapFields(
        FxStruct.pick(["limit", "position"]),
      ),
    },
    input: Schemas.GetSdkTypesRequest,
    output: Schemas.GetSdkTypesResponseContent,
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
      params: Schemas.GetStageRequest.mapFields(
        FxStruct.pick(["stageName", "restApiId"]),
      ),
    },
    input: Schemas.GetStageRequest,
    output: Schemas.GetStageResponseContent,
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
      params: Schemas.GetStagesRequest.mapFields(FxStruct.pick(["restApiId"])),
      query: Schemas.GetStagesRequest.mapFields(
        FxStruct.pick(["deploymentId"]),
      ),
    },
    input: Schemas.GetStagesRequest,
    output: Schemas.GetStagesResponseContent,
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
      params: Schemas.GetTagsRequest.mapFields(FxStruct.pick(["resourceArn"])),
      query: Schemas.GetTagsRequest.mapFields(
        FxStruct.pick(["limit", "position"]),
      ),
    },
    input: Schemas.GetTagsRequest,
    output: Schemas.GetTagsResponseContent,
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
      params: Schemas.GetUsageRequest.mapFields(FxStruct.pick(["usagePlanId"])),
      query: Schemas.GetUsageRequest.mapFields(
        FxStruct.pick(["endDate", "limit", "keyId", "position", "startDate"]),
      ),
    },
    input: Schemas.GetUsageRequest,
    output: Schemas.GetUsageResponseContent,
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
      params: Schemas.GetUsagePlanRequest.mapFields(
        FxStruct.pick(["usagePlanId"]),
      ),
    },
    input: Schemas.GetUsagePlanRequest,
    output: Schemas.GetUsagePlanResponseContent,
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
      params: Schemas.GetUsagePlanKeyRequest.mapFields(
        FxStruct.pick(["usagePlanId", "keyId"]),
      ),
    },
    input: Schemas.GetUsagePlanKeyRequest,
    output: Schemas.GetUsagePlanKeyResponseContent,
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
      params: Schemas.GetUsagePlanKeysRequest.mapFields(
        FxStruct.pick(["usagePlanId"]),
      ),
      query: Schemas.GetUsagePlanKeysRequest.mapFields(
        FxStruct.pick(["limit", "position", "nameQuery"]),
      ).pipe(
        FxSchema.encodeKeys({
          nameQuery: "name",
        }),
      ),
    },
    input: Schemas.GetUsagePlanKeysRequest,
    output: Schemas.GetUsagePlanKeysResponseContent,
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
      query: Schemas.GetUsagePlansRequest.mapFields(
        FxStruct.pick(["limit", "keyId", "position"]),
      ),
    },
    input: Schemas.GetUsagePlansRequest,
    output: Schemas.GetUsagePlansResponseContent,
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
      params: Schemas.GetVpcLinkRequest.mapFields(FxStruct.pick(["vpcLinkId"])),
    },
    input: Schemas.GetVpcLinkRequest,
    output: Schemas.GetVpcLinkResponseContent,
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
      query: Schemas.GetVpcLinksRequest.mapFields(
        FxStruct.pick(["limit", "position"]),
      ),
    },
    input: Schemas.GetVpcLinksRequest,
    output: Schemas.GetVpcLinksResponseContent,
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
      query: Schemas.ImportApiKeysRequest.mapFields(
        FxStruct.pick(["format", "failOnWarnings"]),
      ).pipe(
        FxSchema.encodeKeys({
          failOnWarnings: "failonwarnings",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas.ImportApiKeysRequest,
        (value) => value.body,
        "application/octet-stream",
      ),
    },
    input: Schemas.ImportApiKeysRequest,
    output: Schemas.ImportApiKeysResponseContent,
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
      params: Schemas.ImportDocumentationPartsRequest.mapFields(
        FxStruct.pick(["restApiId"]),
      ),
      query: Schemas.ImportDocumentationPartsRequest.mapFields(
        FxStruct.pick(["mode", "failOnWarnings"]),
      ).pipe(
        FxSchema.encodeKeys({
          failOnWarnings: "failonwarnings",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas.ImportDocumentationPartsRequest,
        (value) => value.body,
        "application/octet-stream",
      ),
    },
    input: Schemas.ImportDocumentationPartsRequest,
    output: Schemas.ImportDocumentationPartsResponseContent,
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
        Schemas.ImportRestApiRequest.mapFields(FxStruct.pick(["parameters"])),
        "parameters",
        Schemas.ImportRestApiRequest.mapFields(
          FxStruct.pick(["failOnWarnings"]),
        ).pipe(
          FxSchema.encodeKeys({
            failOnWarnings: "failonwarnings",
          }),
        ),
      ),
      payload: awsHttpBlobRequest(
        Schemas.ImportRestApiRequest,
        (value) => value.body,
        "application/octet-stream",
      ),
    },
    input: Schemas.ImportRestApiRequest,
    output: Schemas.ImportRestApiResponseContent,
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
      params: Schemas.PutGatewayResponseRequest.mapFields(
        FxStruct.pick(["responseType", "restApiId"]),
      ),
      payload: Schemas.PutGatewayResponseRequest.mapFields(
        FxStruct.pick([
          "responseParameters",
          "responseTemplates",
          "statusCode",
        ]),
      ),
    },
    input: Schemas.PutGatewayResponseRequest,
    output: Schemas.PutGatewayResponseResponseContent,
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
      params: Schemas.PutIntegrationRequest.mapFields(
        FxStruct.pick(["resourceId", "requestHttpMethod", "restApiId"]),
      ).pipe(
        FxSchema.encodeKeys({
          requestHttpMethod: "httpMethod",
        }),
      ),
      payload: Schemas.PutIntegrationRequest.mapFields(
        FxStruct.pick([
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
    input: Schemas.PutIntegrationRequest,
    output: Schemas.PutIntegrationResponseContent,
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
      params: Schemas.PutIntegrationResponseRequest.mapFields(
        FxStruct.pick(["resourceId", "restApiId", "httpMethod", "statusCode"]),
      ),
      payload: Schemas.PutIntegrationResponseRequest.mapFields(
        FxStruct.pick([
          "responseParameters",
          "selectionPattern",
          "contentHandling",
          "responseTemplates",
        ]),
      ),
    },
    input: Schemas.PutIntegrationResponseRequest,
    output: Schemas.PutIntegrationResponseResponseContent,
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
      params: Schemas.PutMethodRequest.mapFields(
        FxStruct.pick(["resourceId", "restApiId", "httpMethod"]),
      ),
      payload: Schemas.PutMethodRequest.mapFields(
        FxStruct.pick([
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
    input: Schemas.PutMethodRequest,
    output: Schemas.PutMethodResponseContent,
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
      params: Schemas.PutMethodResponseRequest.mapFields(
        FxStruct.pick(["resourceId", "restApiId", "httpMethod", "statusCode"]),
      ),
      payload: Schemas.PutMethodResponseRequest.mapFields(
        FxStruct.pick(["responseParameters", "responseModels"]),
      ),
    },
    input: Schemas.PutMethodResponseRequest,
    output: Schemas.PutMethodResponseResponseContent,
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
      params: Schemas.PutRestApiRequest.mapFields(FxStruct.pick(["restApiId"])),
      query: awsHttpQueryParams(
        Schemas.PutRestApiRequest.mapFields(FxStruct.pick(["parameters"])),
        "parameters",
        Schemas.PutRestApiRequest.mapFields(
          FxStruct.pick(["mode", "failOnWarnings"]),
        ).pipe(
          FxSchema.encodeKeys({
            failOnWarnings: "failonwarnings",
          }),
        ),
      ),
      payload: awsHttpBlobRequest(
        Schemas.PutRestApiRequest,
        (value) => value.body,
        "application/octet-stream",
      ),
    },
    input: Schemas.PutRestApiRequest,
    output: Schemas.PutRestApiResponseContent,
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
      query: Schemas.RejectDomainNameAccessAssociationRequest.mapFields(
        FxStruct.pick(["domainNameAccessAssociationArn", "domainNameArn"]),
      ),
    },
    input: Schemas.RejectDomainNameAccessAssociationRequest,
    output: HttpApiSchema.Empty(202),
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
      params: Schemas.TagResourceRequest.mapFields(
        FxStruct.pick(["resourceArn"]),
      ),
      payload: Schemas.TagResourceRequest.mapFields(FxStruct.pick(["tags"])),
    },
    input: Schemas.TagResourceRequest,
    output: HttpApiSchema.Empty(204),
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
      params: Schemas.TestInvokeAuthorizerRequest.mapFields(
        FxStruct.pick(["authorizerId", "restApiId"]),
      ),
      payload: Schemas.TestInvokeAuthorizerRequest.mapFields(
        FxStruct.pick([
          "pathWithQueryString",
          "headers",
          "multiValueHeaders",
          "body",
          "stageVariables",
          "additionalContext",
        ]),
      ),
    },
    input: Schemas.TestInvokeAuthorizerRequest,
    output: Schemas.TestInvokeAuthorizerResponseContent,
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
      params: Schemas.TestInvokeMethodRequest.mapFields(
        FxStruct.pick(["resourceId", "restApiId", "httpMethod"]),
      ),
      payload: Schemas.TestInvokeMethodRequest.mapFields(
        FxStruct.pick([
          "pathWithQueryString",
          "headers",
          "multiValueHeaders",
          "clientCertificateId",
          "body",
          "stageVariables",
        ]),
      ),
    },
    input: Schemas.TestInvokeMethodRequest,
    output: Schemas.TestInvokeMethodResponseContent,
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
      params: Schemas.UntagResourceRequest.mapFields(
        FxStruct.pick(["resourceArn"]),
      ),
      query: Schemas.UntagResourceRequest.mapFields(FxStruct.pick(["tagKeys"])),
    },
    input: Schemas.UntagResourceRequest,
    output: HttpApiSchema.Empty(204),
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
      payload: Schemas.UpdateAccountRequest.mapFields(
        FxStruct.pick(["patchOperations"]),
      ),
    },
    input: Schemas.UpdateAccountRequest,
    output: Schemas.UpdateAccountResponseContent,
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
      params: Schemas.UpdateApiKeyRequest.mapFields(FxStruct.pick(["apiKey"])),
      payload: Schemas.UpdateApiKeyRequest.mapFields(
        FxStruct.pick(["patchOperations"]),
      ),
    },
    input: Schemas.UpdateApiKeyRequest,
    output: Schemas.UpdateApiKeyResponseContent,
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
      params: Schemas.UpdateAuthorizerRequest.mapFields(
        FxStruct.pick(["authorizerId", "restApiId"]),
      ),
      payload: Schemas.UpdateAuthorizerRequest.mapFields(
        FxStruct.pick(["patchOperations"]),
      ),
    },
    input: Schemas.UpdateAuthorizerRequest,
    output: Schemas.UpdateAuthorizerResponseContent,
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
      params: Schemas.UpdateBasePathMappingRequest.mapFields(
        FxStruct.pick(["basePath", "domainName"]),
      ),
      query: Schemas.UpdateBasePathMappingRequest.mapFields(
        FxStruct.pick(["domainNameId"]),
      ),
      payload: Schemas.UpdateBasePathMappingRequest.mapFields(
        FxStruct.pick(["patchOperations"]),
      ),
    },
    input: Schemas.UpdateBasePathMappingRequest,
    output: Schemas.UpdateBasePathMappingResponseContent,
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
      params: Schemas.UpdateClientCertificateRequest.mapFields(
        FxStruct.pick(["clientCertificateId"]),
      ),
      payload: Schemas.UpdateClientCertificateRequest.mapFields(
        FxStruct.pick(["patchOperations"]),
      ),
    },
    input: Schemas.UpdateClientCertificateRequest,
    output: Schemas.UpdateClientCertificateResponseContent,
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
      params: Schemas.UpdateDeploymentRequest.mapFields(
        FxStruct.pick(["restApiId", "deploymentId"]),
      ),
      payload: Schemas.UpdateDeploymentRequest.mapFields(
        FxStruct.pick(["patchOperations"]),
      ),
    },
    input: Schemas.UpdateDeploymentRequest,
    output: Schemas.UpdateDeploymentResponseContent,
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
      params: Schemas.UpdateDocumentationPartRequest.mapFields(
        FxStruct.pick(["restApiId", "documentationPartId"]),
      ),
      payload: Schemas.UpdateDocumentationPartRequest.mapFields(
        FxStruct.pick(["patchOperations"]),
      ),
    },
    input: Schemas.UpdateDocumentationPartRequest,
    output: Schemas.UpdateDocumentationPartResponseContent,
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
      params: Schemas.UpdateDocumentationVersionRequest.mapFields(
        FxStruct.pick(["restApiId", "documentationVersion"]),
      ),
      payload: Schemas.UpdateDocumentationVersionRequest.mapFields(
        FxStruct.pick(["patchOperations"]),
      ),
    },
    input: Schemas.UpdateDocumentationVersionRequest,
    output: Schemas.UpdateDocumentationVersionResponseContent,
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
      params: Schemas.UpdateDomainNameRequest.mapFields(
        FxStruct.pick(["domainName"]),
      ),
      query: Schemas.UpdateDomainNameRequest.mapFields(
        FxStruct.pick(["domainNameId"]),
      ),
      payload: Schemas.UpdateDomainNameRequest.mapFields(
        FxStruct.pick(["patchOperations"]),
      ),
    },
    input: Schemas.UpdateDomainNameRequest,
    output: Schemas.UpdateDomainNameResponseContent,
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
      params: Schemas.UpdateGatewayResponseRequest.mapFields(
        FxStruct.pick(["responseType", "restApiId"]),
      ),
      payload: Schemas.UpdateGatewayResponseRequest.mapFields(
        FxStruct.pick(["patchOperations"]),
      ),
    },
    input: Schemas.UpdateGatewayResponseRequest,
    output: Schemas.UpdateGatewayResponseResponseContent,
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
      params: Schemas.UpdateIntegrationRequest.mapFields(
        FxStruct.pick(["resourceId", "restApiId", "httpMethod"]),
      ),
      payload: Schemas.UpdateIntegrationRequest.mapFields(
        FxStruct.pick(["patchOperations"]),
      ),
    },
    input: Schemas.UpdateIntegrationRequest,
    output: Schemas.UpdateIntegrationResponseContent,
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
      params: Schemas.UpdateIntegrationResponseRequest.mapFields(
        FxStruct.pick(["resourceId", "restApiId", "httpMethod", "statusCode"]),
      ),
      payload: Schemas.UpdateIntegrationResponseRequest.mapFields(
        FxStruct.pick(["patchOperations"]),
      ),
    },
    input: Schemas.UpdateIntegrationResponseRequest,
    output: Schemas.UpdateIntegrationResponseResponseContent,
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
      params: Schemas.UpdateMethodRequest.mapFields(
        FxStruct.pick(["resourceId", "restApiId", "httpMethod"]),
      ),
      payload: Schemas.UpdateMethodRequest.mapFields(
        FxStruct.pick(["patchOperations"]),
      ),
    },
    input: Schemas.UpdateMethodRequest,
    output: Schemas.UpdateMethodResponseContent,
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
      params: Schemas.UpdateMethodResponseRequest.mapFields(
        FxStruct.pick(["resourceId", "restApiId", "httpMethod", "statusCode"]),
      ),
      payload: Schemas.UpdateMethodResponseRequest.mapFields(
        FxStruct.pick(["patchOperations"]),
      ),
    },
    input: Schemas.UpdateMethodResponseRequest,
    output: Schemas.UpdateMethodResponseResponseContent,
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
      params: Schemas.UpdateModelRequest.mapFields(
        FxStruct.pick(["modelName", "restApiId"]),
      ),
      payload: Schemas.UpdateModelRequest.mapFields(
        FxStruct.pick(["patchOperations"]),
      ),
    },
    input: Schemas.UpdateModelRequest,
    output: Schemas.UpdateModelResponseContent,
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
      params: Schemas.UpdateRequestValidatorRequest.mapFields(
        FxStruct.pick(["requestValidatorId", "restApiId"]),
      ),
      payload: Schemas.UpdateRequestValidatorRequest.mapFields(
        FxStruct.pick(["patchOperations"]),
      ),
    },
    input: Schemas.UpdateRequestValidatorRequest,
    output: Schemas.UpdateRequestValidatorResponseContent,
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
      params: Schemas.UpdateResourceRequest.mapFields(
        FxStruct.pick(["resourceId", "restApiId"]),
      ),
      payload: Schemas.UpdateResourceRequest.mapFields(
        FxStruct.pick(["patchOperations"]),
      ),
    },
    input: Schemas.UpdateResourceRequest,
    output: Schemas.UpdateResourceResponseContent,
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
      params: Schemas.UpdateRestApiRequest.mapFields(
        FxStruct.pick(["restApiId"]),
      ),
      payload: Schemas.UpdateRestApiRequest.mapFields(
        FxStruct.pick(["patchOperations"]),
      ),
    },
    input: Schemas.UpdateRestApiRequest,
    output: Schemas.UpdateRestApiResponseContent,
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
      params: Schemas.UpdateStageRequest.mapFields(
        FxStruct.pick(["stageName", "restApiId"]),
      ),
      payload: Schemas.UpdateStageRequest.mapFields(
        FxStruct.pick(["patchOperations"]),
      ),
    },
    input: Schemas.UpdateStageRequest,
    output: Schemas.UpdateStageResponseContent,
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
      params: Schemas.UpdateUsageRequest.mapFields(
        FxStruct.pick(["usagePlanId", "keyId"]),
      ),
      payload: Schemas.UpdateUsageRequest.mapFields(
        FxStruct.pick(["patchOperations"]),
      ),
    },
    input: Schemas.UpdateUsageRequest,
    output: Schemas.UpdateUsageResponseContent,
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
      params: Schemas.UpdateUsagePlanRequest.mapFields(
        FxStruct.pick(["usagePlanId"]),
      ),
      payload: Schemas.UpdateUsagePlanRequest.mapFields(
        FxStruct.pick(["patchOperations"]),
      ),
    },
    input: Schemas.UpdateUsagePlanRequest,
    output: Schemas.UpdateUsagePlanResponseContent,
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
      params: Schemas.UpdateVpcLinkRequest.mapFields(
        FxStruct.pick(["vpcLinkId"]),
      ),
      payload: Schemas.UpdateVpcLinkRequest.mapFields(
        FxStruct.pick(["patchOperations"]),
      ),
    },
    input: Schemas.UpdateVpcLinkRequest,
    output: Schemas.UpdateVpcLinkResponseContent,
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
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createApiKeyOperation()),
  );

/** Adds a new Authorizer resource to an existing RestApi resource. */
export const makeCreateAuthorizer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createAuthorizerOperation()),
  );

/** Creates a new BasePathMapping resource. */
export const makeCreateBasePathMapping = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createBasePathMappingOperation()),
  );

/** Creates a Deployment resource, which makes a specified RestApi callable over the internet. */
export const makeCreateDeployment = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createDeploymentOperation()),
  );

/** Creates a documentation part. */
export const makeCreateDocumentationPart = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createDocumentationPartOperation()),
  );

/** Creates a documentation version */
export const makeCreateDocumentationVersion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createDocumentationVersionOperation()),
  );

/** Creates a new domain name. */
export const makeCreateDomainName = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createDomainNameOperation()),
  );

/** Creates a domain name access association resource between an access association source and a private custom domain name. */
export const makeCreateDomainNameAccessAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(
      createDomainNameAccessAssociationOperation(),
    ),
  );

/** Adds a new Model resource to an existing RestApi resource. */
export const makeCreateModel = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createModelOperation()),
  );

/** Creates a RequestValidator of a given RestApi. */
export const makeCreateRequestValidator = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createRequestValidatorOperation()),
  );

/** Creates a Resource resource. */
export const makeCreateResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createResourceOperation()),
  );

/** Creates a new RestApi resource. */
export const makeCreateRestApi = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createRestApiOperation()),
  );

/** Creates a new Stage resource that references a pre-existing Deployment for the API. */
export const makeCreateStage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createStageOperation()),
  );

/** Creates a usage plan with the throttle and quota limits, as well as the associated API stages, specified in the payload. */
export const makeCreateUsagePlan = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createUsagePlanOperation()),
  );

/** Creates a usage plan key for adding an existing API key to a usage plan. */
export const makeCreateUsagePlanKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createUsagePlanKeyOperation()),
  );

/** Creates a VPC link, under the caller's account in a selected region, in an asynchronous operation that typically takes 2-4 minutes to complete and become operational. The caller must have permissions to create and update VPC Endpoint services. */
export const makeCreateVpcLink = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(createVpcLinkOperation()),
  );

/** Deletes the ApiKey resource. Success means AWS accepted the request. */
export const makeDeleteApiKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteApiKeyOperation()),
  );

/** Deletes an existing Authorizer resource. Success means AWS accepted the request. */
export const makeDeleteAuthorizer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteAuthorizerOperation()),
  );

/** Deletes the BasePathMapping resource. Success means AWS accepted the request. */
export const makeDeleteBasePathMapping = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteBasePathMappingOperation()),
  );

/** Deletes the ClientCertificate resource. Success means AWS accepted the request. */
export const makeDeleteClientCertificate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteClientCertificateOperation()),
  );

/** Deletes a Deployment resource. Deleting a deployment will only succeed if there are no Stage resources associated with it. Success means AWS accepted the request. */
export const makeDeleteDeployment = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteDeploymentOperation()),
  );

/** Deletes a documentation part Success means AWS accepted the request. */
export const makeDeleteDocumentationPart = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteDocumentationPartOperation()),
  );

/** Deletes a documentation version. Success means AWS accepted the request. */
export const makeDeleteDocumentationVersion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteDocumentationVersionOperation()),
  );

/** Deletes the DomainName resource. Success means AWS accepted the request. */
export const makeDeleteDomainName = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteDomainNameOperation()),
  );

/** Deletes the DomainNameAccessAssociation resource. Success means AWS accepted the request. */
export const makeDeleteDomainNameAccessAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(
      deleteDomainNameAccessAssociationOperation(),
    ),
  );

/** Clears any customization of a GatewayResponse of a specified response type on the given RestApi and resets it with the default settings. Success means AWS accepted the request. */
export const makeDeleteGatewayResponse = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteGatewayResponseOperation()),
  );

/** Represents a delete integration. Success means AWS accepted the request. */
export const makeDeleteIntegration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteIntegrationOperation()),
  );

/** Represents a delete integration response. Success means AWS accepted the request. */
export const makeDeleteIntegrationResponse = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteIntegrationResponseOperation()),
  );

/** Deletes an existing Method resource. Success means AWS accepted the request. */
export const makeDeleteMethod = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteMethodOperation()),
  );

/** Deletes an existing MethodResponse resource. Success means AWS accepted the request. */
export const makeDeleteMethodResponse = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteMethodResponseOperation()),
  );

/** Deletes a model. Success means AWS accepted the request. */
export const makeDeleteModel = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteModelOperation()),
  );

/** Deletes a RequestValidator of a given RestApi. Success means AWS accepted the request. */
export const makeDeleteRequestValidator = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteRequestValidatorOperation()),
  );

/** Deletes a Resource resource. Success means AWS accepted the request. */
export const makeDeleteResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteResourceOperation()),
  );

/** Deletes the specified API. Success means AWS accepted the request. */
export const makeDeleteRestApi = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteRestApiOperation()),
  );

/** Deletes a Stage resource. Success means AWS accepted the request. */
export const makeDeleteStage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteStageOperation()),
  );

/** Deletes a usage plan of a given plan Id. Success means AWS accepted the request. */
export const makeDeleteUsagePlan = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteUsagePlanOperation()),
  );

/** Deletes a usage plan key and remove the underlying API key from the associated usage plan. Success means AWS accepted the request. */
export const makeDeleteUsagePlanKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteUsagePlanKeyOperation()),
  );

/** Deletes an existing VpcLink of a specified identifier. Success means AWS accepted the request. */
export const makeDeleteVpcLink = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(deleteVpcLinkOperation()),
  );

/** Flushes all authorizer cache entries on a stage. Success means AWS accepted the request. */
export const makeFlushStageAuthorizersCache = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(flushStageAuthorizersCacheOperation()),
  );

/** Flushes a stage's cache. Success means AWS accepted the request. */
export const makeFlushStageCache = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(flushStageCacheOperation()),
  );

/** Generates a ClientCertificate resource. */
export const makeGenerateClientCertificate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(generateClientCertificateOperation()),
  );

/** Gets information about the current Account resource. */
export const makeGetAccount = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getAccountOperation()),
  );

/** Gets information about the current ApiKey resource. */
export const makeGetApiKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getApiKeyOperation()),
  );

/** Gets information about the current ApiKeys resource. This call returns one page. Use getApiKeysPages to read subsequent pages. */
export const makeGetApiKeys = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getApiKeysOperation()),
  );

/** Describe an existing Authorizer resource. */
export const makeGetAuthorizer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getAuthorizerOperation()),
  );

/** Describe an existing Authorizers resource. */
export const makeGetAuthorizers = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getAuthorizersOperation()),
  );

/** Describe a BasePathMapping resource. */
export const makeGetBasePathMapping = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getBasePathMappingOperation()),
  );

/** Represents a collection of BasePathMapping resources. This call returns one page. Use getBasePathMappingsPages to read subsequent pages. */
export const makeGetBasePathMappings = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getBasePathMappingsOperation()),
  );

/** Gets information about the current ClientCertificate resource. */
export const makeGetClientCertificate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getClientCertificateOperation()),
  );

/** Gets a collection of ClientCertificate resources. This call returns one page. Use getClientCertificatesPages to read subsequent pages. */
export const makeGetClientCertificates = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getClientCertificatesOperation()),
  );

/** Gets information about a Deployment resource. */
export const makeGetDeployment = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getDeploymentOperation()),
  );

/** Gets information about a Deployments collection. This call returns one page. Use getDeploymentsPages to read subsequent pages. */
export const makeGetDeployments = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getDeploymentsOperation()),
  );

/** Gets a documentation part. */
export const makeGetDocumentationPart = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getDocumentationPartOperation()),
  );

/** Gets documentation parts. */
export const makeGetDocumentationParts = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getDocumentationPartsOperation()),
  );

/** Gets a documentation version. */
export const makeGetDocumentationVersion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getDocumentationVersionOperation()),
  );

/** Gets documentation versions. */
export const makeGetDocumentationVersions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getDocumentationVersionsOperation()),
  );

/** Represents a domain name that is contained in a simpler, more intuitive URL that can be called. */
export const makeGetDomainName = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getDomainNameOperation()),
  );

/** Represents a collection on DomainNameAccessAssociations resources. */
export const makeGetDomainNameAccessAssociations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(
      getDomainNameAccessAssociationsOperation(),
    ),
  );

/** Represents a collection of DomainName resources. This call returns one page. Use getDomainNamesPages to read subsequent pages. */
export const makeGetDomainNames = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getDomainNamesOperation()),
  );

/** Exports a deployed version of a RestApi in a specified format. */
export const makeGetExport = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getExportOperation()),
  );

/** Gets a GatewayResponse of a specified response type on the given RestApi. */
export const makeGetGatewayResponse = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getGatewayResponseOperation()),
  );

/** Gets the GatewayResponses collection on the given RestApi. If an API developer has not added any definitions for gateway responses, the result will be the API Gateway-generated default GatewayResponses collection for the supported response types. */
export const makeGetGatewayResponses = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getGatewayResponsesOperation()),
  );

/** Get the integration settings. */
export const makeGetIntegration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getIntegrationOperation()),
  );

/** Represents a get integration response. */
export const makeGetIntegrationResponse = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getIntegrationResponseOperation()),
  );

/** Describe an existing Method resource. */
export const makeGetMethod = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getMethodOperation()),
  );

/** Describes a MethodResponse resource. */
export const makeGetMethodResponse = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getMethodResponseOperation()),
  );

/** Describes an existing model defined for a RestApi resource. */
export const makeGetModel = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getModelOperation()),
  );

/** Generates a sample mapping template that can be used to transform a payload into the structure of a model. */
export const makeGetModelTemplate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getModelTemplateOperation()),
  );

/** Describes existing Models defined for a RestApi resource. This call returns one page. Use getModelsPages to read subsequent pages. */
export const makeGetModels = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getModelsOperation()),
  );

/** Gets a RequestValidator of a given RestApi. */
export const makeGetRequestValidator = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getRequestValidatorOperation()),
  );

/** Gets the RequestValidators collection of a given RestApi. */
export const makeGetRequestValidators = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getRequestValidatorsOperation()),
  );

/** Lists information about a resource. */
export const makeGetResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getResourceOperation()),
  );

/** Lists information about a collection of Resource resources. This call returns one page. Use getResourcesPages to read subsequent pages. */
export const makeGetResources = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getResourcesOperation()),
  );

/** Lists the RestApi resource in the collection. */
export const makeGetRestApi = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getRestApiOperation()),
  );

/** Lists the RestApis resources for your collection. This call returns one page. Use getRestApisPages to read subsequent pages. */
export const makeGetRestApis = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getRestApisOperation()),
  );

/** Generates a client SDK for a RestApi and Stage. */
export const makeGetSdk = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getSdkOperation()),
  );

/** Gets an SDK type. */
export const makeGetSdkType = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getSdkTypeOperation()),
  );

/** Gets SDK types */
export const makeGetSdkTypes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getSdkTypesOperation()),
  );

/** Gets information about a Stage resource. */
export const makeGetStage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getStageOperation()),
  );

/** Gets information about one or more Stage resources. */
export const makeGetStages = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getStagesOperation()),
  );

/** Gets the Tags collection for a given resource. */
export const makeGetTags = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getTagsOperation()),
  );

/** Gets the usage data of a usage plan in a specified time interval. This call returns one page. Use getUsagePages to read subsequent pages. */
export const makeGetUsage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getUsageOperation()),
  );

/** Gets a usage plan of a given plan identifier. */
export const makeGetUsagePlan = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getUsagePlanOperation()),
  );

/** Gets a usage plan key of a given key identifier. */
export const makeGetUsagePlanKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getUsagePlanKeyOperation()),
  );

/** Gets all the usage plan keys representing the API keys added to a specified usage plan. This call returns one page. Use getUsagePlanKeysPages to read subsequent pages. */
export const makeGetUsagePlanKeys = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getUsagePlanKeysOperation()),
  );

/** Gets all the usage plans of the caller's account. This call returns one page. Use getUsagePlansPages to read subsequent pages. */
export const makeGetUsagePlans = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getUsagePlansOperation()),
  );

/** Gets a specified VPC link under the caller's account in a region. */
export const makeGetVpcLink = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getVpcLinkOperation()),
  );

/** Gets the VpcLinks collection under the caller's account in a selected region. This call returns one page. Use getVpcLinksPages to read subsequent pages. */
export const makeGetVpcLinks = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(getVpcLinksOperation()),
  );

/** Import API keys from an external source, such as a CSV-formatted file. */
export const makeImportApiKeys = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(importApiKeysOperation()),
  );

/** Imports documentation parts */
export const makeImportDocumentationParts = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(importDocumentationPartsOperation()),
  );

/** A feature of the API Gateway control service for creating a new API from an external API definition file. */
export const makeImportRestApi = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(importRestApiOperation()),
  );

/** Creates a customization of a GatewayResponse of a specified response type and status code on the given RestApi. */
export const makePutGatewayResponse = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(putGatewayResponseOperation()),
  );

/** Sets up a method's integration. */
export const makePutIntegration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(putIntegrationOperation()),
  );

/** Represents a put integration. */
export const makePutIntegrationResponse = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(putIntegrationResponseOperation()),
  );

/** Add a method to an existing Resource resource. */
export const makePutMethod = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(putMethodOperation()),
  );

/** Adds a MethodResponse to an existing Method resource. */
export const makePutMethodResponse = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(putMethodResponseOperation()),
  );

/** A feature of the API Gateway control service for updating an existing API with an input of external API definitions. The update can take the form of merging the supplied definition into the existing API or overwriting the existing API. */
export const makePutRestApi = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(putRestApiOperation()),
  );

/** Rejects a domain name access association with a private custom domain name. Success means AWS accepted the request. */
export const makeRejectDomainNameAccessAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(
      rejectDomainNameAccessAssociationOperation(),
    ),
  );

/** Adds or updates a tag on a given resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(tagResourceOperation()),
  );

/** Simulate the execution of an Authorizer in your RestApi with headers, parameters, and an incoming request body. */
export const makeTestInvokeAuthorizer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(testInvokeAuthorizerOperation()),
  );

/** Simulate the invocation of a Method in your RestApi with headers, parameters, and an incoming request body. */
export const makeTestInvokeMethod = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(testInvokeMethodOperation()),
  );

/** Removes a tag from a given resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(untagResourceOperation()),
  );

/** Changes information about the current Account resource. */
export const makeUpdateAccount = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateAccountOperation()),
  );

/** Changes information about an ApiKey resource. */
export const makeUpdateApiKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateApiKeyOperation()),
  );

/** Updates an existing Authorizer resource. */
export const makeUpdateAuthorizer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateAuthorizerOperation()),
  );

/** Changes information about the BasePathMapping resource. */
export const makeUpdateBasePathMapping = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateBasePathMappingOperation()),
  );

/** Changes information about an ClientCertificate resource. */
export const makeUpdateClientCertificate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateClientCertificateOperation()),
  );

/** Changes information about a Deployment resource. */
export const makeUpdateDeployment = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateDeploymentOperation()),
  );

/** Updates a documentation part. */
export const makeUpdateDocumentationPart = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateDocumentationPartOperation()),
  );

/** Updates a documentation version. */
export const makeUpdateDocumentationVersion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateDocumentationVersionOperation()),
  );

/** Changes information about the DomainName resource. */
export const makeUpdateDomainName = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateDomainNameOperation()),
  );

/** Updates a GatewayResponse of a specified response type on the given RestApi. */
export const makeUpdateGatewayResponse = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateGatewayResponseOperation()),
  );

/** Represents an update integration. */
export const makeUpdateIntegration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateIntegrationOperation()),
  );

/** Represents an update integration response. */
export const makeUpdateIntegrationResponse = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateIntegrationResponseOperation()),
  );

/** Updates an existing Method resource. */
export const makeUpdateMethod = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateMethodOperation()),
  );

/** Updates an existing MethodResponse resource. */
export const makeUpdateMethodResponse = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateMethodResponseOperation()),
  );

/** Changes information about a model. The maximum size of the model is 400 KB. */
export const makeUpdateModel = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateModelOperation()),
  );

/** Updates a RequestValidator of a given RestApi. */
export const makeUpdateRequestValidator = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateRequestValidatorOperation()),
  );

/** Changes information about a Resource resource. */
export const makeUpdateResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateResourceOperation()),
  );

/** Changes information about the specified API. */
export const makeUpdateRestApi = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateRestApiOperation()),
  );

/** Changes information about a Stage resource. */
export const makeUpdateStage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateStageOperation()),
  );

/** Grants a temporary extension to the remaining quota of a usage plan associated with a specified API key. */
export const makeUpdateUsage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateUsageOperation()),
  );

/** Updates a usage plan of a given plan Id. */
export const makeUpdateUsagePlan = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateUsagePlanOperation()),
  );

/** Updates an existing VpcLink of a specified identifier. */
export const makeUpdateVpcLink = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayService)(updateVpcLinkOperation()),
  );

/** The makeAPIGatewayClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAPIGatewayClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(apiGatewayService);
    const bindOperationPages = aws.bindOperationPages(apiGatewayService);
    const getApiKeysOperationDefinition = getApiKeysOperation();
    const getBasePathMappingsOperationDefinition =
      getBasePathMappingsOperation();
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
      createDocumentationPart: bindOperation(
        createDocumentationPartOperation(),
      ),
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
      deleteClientCertificate: bindOperation(
        deleteClientCertificateOperation(),
      ),
      /** Deletes a Deployment resource. Deleting a deployment will only succeed if there are no Stage resources associated with it. Success means AWS accepted the request. */
      deleteDeployment: bindOperation(deleteDeploymentOperation()),
      /** Deletes a documentation part Success means AWS accepted the request. */
      deleteDocumentationPart: bindOperation(
        deleteDocumentationPartOperation(),
      ),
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
      getBasePathMappings: bindOperation(
        getBasePathMappingsOperationDefinition,
      ),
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
      getDocumentationVersion: bindOperation(
        getDocumentationVersionOperation(),
      ),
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
      /** Updates an existing Authorizer resource. */
      updateAuthorizer: bindOperation(updateAuthorizerOperation()),
      /** Changes information about the BasePathMapping resource. */
      updateBasePathMapping: bindOperation(updateBasePathMappingOperation()),
      /** Changes information about an ClientCertificate resource. */
      updateClientCertificate: bindOperation(
        updateClientCertificateOperation(),
      ),
      /** Changes information about a Deployment resource. */
      updateDeployment: bindOperation(updateDeploymentOperation()),
      /** Updates a documentation part. */
      updateDocumentationPart: bindOperation(
        updateDocumentationPartOperation(),
      ),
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
      getDeploymentsPages: bindOperationPages(
        getDeploymentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getDomainNamesPages: bindOperationPages(
        getDomainNamesOperationDefinition,
      ),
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
  },
);
