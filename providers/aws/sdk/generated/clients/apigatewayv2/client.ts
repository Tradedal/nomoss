import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import { awsHttpBlobBody } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as FxSchema from "effect/Schema";
import * as FxStruct from "effect/Struct";
import * as Schemas from "./schemas.js";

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

const apiGatewayV2ErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas.BadRequestException,
};

const apiGatewayV2ErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas.ConflictException,
};

const apiGatewayV2ErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas.NotFoundException,
};

const apiGatewayV2ErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas.TooManyRequestsException,
};

const apiGatewayV2ErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas.AccessDeniedException,
};

const createApiOperation = () =>
  ({
    name: "CreateApi",
    method: "POST",
    path: "/v2/apis",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas.CreateApiRequest.mapFields(
        FxStruct.pick([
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
    input: Schemas.CreateApiRequest,
    output: Schemas.CreateApiResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const createApiMappingOperation = () =>
  ({
    name: "CreateApiMapping",
    method: "POST",
    path: "/v2/domainnames/:DomainName/apimappings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.CreateApiMappingRequest.mapFields(
        FxStruct.pick(["DomainName"]),
      ),
      payload: Schemas.CreateApiMappingRequest.mapFields(
        FxStruct.pick(["stage", "apiMappingKey", "apiId"]),
      ),
    },
    input: Schemas.CreateApiMappingRequest,
    output: Schemas.CreateApiMappingResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const createAuthorizerOperation = () =>
  ({
    name: "CreateAuthorizer",
    method: "POST",
    path: "/v2/apis/:ApiId/authorizers",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas.CreateAuthorizerRequest.mapFields(
        FxStruct.pick(["ApiId"]),
      ),
      payload: Schemas.CreateAuthorizerRequest.mapFields(
        FxStruct.pick([
          "identityValidationExpression",
          "authorizerCredentialsArn",
          "authorizerUri",
          "authorizerType",
          "jwtConfiguration",
          "authorizerResultTtlInSeconds",
          "authorizerPayloadFormatVersion",
          "identitySource",
          "enableSimpleResponses",
          "name",
        ]),
      ),
    },
    input: Schemas.CreateAuthorizerRequest,
    output: Schemas.CreateAuthorizerResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const createDeploymentOperation = () =>
  ({
    name: "CreateDeployment",
    method: "POST",
    path: "/v2/apis/:ApiId/deployments",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas.CreateDeploymentRequest.mapFields(
        FxStruct.pick(["ApiId"]),
      ),
      payload: Schemas.CreateDeploymentRequest.mapFields(
        FxStruct.pick(["description", "stageName"]),
      ),
    },
    input: Schemas.CreateDeploymentRequest,
    output: Schemas.CreateDeploymentResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const createDomainNameOperation = () =>
  ({
    name: "CreateDomainName",
    method: "POST",
    path: "/v2/domainnames",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas.CreateDomainNameRequest.mapFields(
        FxStruct.pick([
          "mutualTlsAuthentication",
          "routingMode",
          "domainName",
          "domainNameConfigurations",
          "tags",
        ]),
      ),
    },
    input: Schemas.CreateDomainNameRequest,
    output: Schemas.CreateDomainNameResponseContent,
    errors: [
      apiGatewayV2ErrorAccessDeniedException,
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const createIntegrationOperation = () =>
  ({
    name: "CreateIntegration",
    method: "POST",
    path: "/v2/apis/:ApiId/integrations",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas.CreateIntegrationRequest.mapFields(
        FxStruct.pick(["ApiId"]),
      ),
      payload: Schemas.CreateIntegrationRequest.mapFields(
        FxStruct.pick([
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
    input: Schemas.CreateIntegrationRequest,
    output: Schemas.CreateIntegrationResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const createIntegrationResponseOperation = () =>
  ({
    name: "CreateIntegrationResponse",
    method: "POST",
    path: "/v2/apis/:ApiId/integrations/:IntegrationId/integrationresponses",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas.CreateIntegrationResponseRequest.mapFields(
        FxStruct.pick(["IntegrationId", "ApiId"]),
      ),
      payload: Schemas.CreateIntegrationResponseRequest.mapFields(
        FxStruct.pick([
          "responseTemplates",
          "templateSelectionExpression",
          "responseParameters",
          "contentHandlingStrategy",
          "integrationResponseKey",
        ]),
      ),
    },
    input: Schemas.CreateIntegrationResponseRequest,
    output: Schemas.CreateIntegrationResponseResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const createModelOperation = () =>
  ({
    name: "CreateModel",
    method: "POST",
    path: "/v2/apis/:ApiId/models",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas.CreateModelRequest.mapFields(FxStruct.pick(["ApiId"])),
      payload: Schemas.CreateModelRequest.mapFields(
        FxStruct.pick(["description", "contentType", "schema", "name"]),
      ),
    },
    input: Schemas.CreateModelRequest,
    output: Schemas.CreateModelResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const createPortalOperation = () =>
  ({
    name: "CreatePortal",
    method: "POST",
    path: "/v2/portals",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas.CreatePortalRequest.mapFields(
        FxStruct.pick([
          "authorization",
          "logoUri",
          "includedPortalProductArns",
          "rumAppMonitorName",
          "portalContent",
          "endpointConfiguration",
          "tags",
        ]),
      ),
    },
    input: Schemas.CreatePortalRequest,
    output: Schemas.CreatePortalResponseContent,
    errors: [
      apiGatewayV2ErrorAccessDeniedException,
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const createPortalProductOperation = () =>
  ({
    name: "CreatePortalProduct",
    method: "POST",
    path: "/v2/portalproducts",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas.CreatePortalProductRequest.mapFields(
        FxStruct.pick(["description", "displayName", "tags"]),
      ),
    },
    input: Schemas.CreatePortalProductRequest,
    output: Schemas.CreatePortalProductResponseContent,
    errors: [
      apiGatewayV2ErrorAccessDeniedException,
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const createProductPageOperation = () =>
  ({
    name: "CreateProductPage",
    method: "POST",
    path: "/v2/portalproducts/:PortalProductId/productpages",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas.CreateProductPageRequest.mapFields(
        FxStruct.pick(["PortalProductId"]),
      ),
      payload: Schemas.CreateProductPageRequest.mapFields(
        FxStruct.pick(["displayContent"]),
      ),
    },
    input: Schemas.CreateProductPageRequest,
    output: Schemas.CreateProductPageResponseContent,
    errors: [
      apiGatewayV2ErrorAccessDeniedException,
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const createProductRestEndpointPageOperation = () =>
  ({
    name: "CreateProductRestEndpointPage",
    method: "POST",
    path: "/v2/portalproducts/:PortalProductId/productrestendpointpages",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas.CreateProductRestEndpointPageRequest.mapFields(
        FxStruct.pick(["PortalProductId"]),
      ),
      payload: Schemas.CreateProductRestEndpointPageRequest.mapFields(
        FxStruct.pick([
          "restEndpointIdentifier",
          "tryItState",
          "displayContent",
        ]),
      ),
    },
    input: Schemas.CreateProductRestEndpointPageRequest,
    output: Schemas.CreateProductRestEndpointPageResponseContent,
    errors: [
      apiGatewayV2ErrorAccessDeniedException,
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const createRouteOperation = () =>
  ({
    name: "CreateRoute",
    method: "POST",
    path: "/v2/apis/:ApiId/routes",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas.CreateRouteRequest.mapFields(FxStruct.pick(["ApiId"])),
      payload: Schemas.CreateRouteRequest.mapFields(
        FxStruct.pick([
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
    input: Schemas.CreateRouteRequest,
    output: Schemas.CreateRouteResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const createRouteResponseOperation = () =>
  ({
    name: "CreateRouteResponse",
    method: "POST",
    path: "/v2/apis/:ApiId/routes/:RouteId/routeresponses",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas.CreateRouteResponseRequest.mapFields(
        FxStruct.pick(["RouteId", "ApiId"]),
      ),
      payload: Schemas.CreateRouteResponseRequest.mapFields(
        FxStruct.pick([
          "routeResponseKey",
          "responseParameters",
          "modelSelectionExpression",
          "responseModels",
        ]),
      ),
    },
    input: Schemas.CreateRouteResponseRequest,
    output: Schemas.CreateRouteResponseResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const createRoutingRuleOperation = () =>
  ({
    name: "CreateRoutingRule",
    method: "POST",
    path: "/v2/domainnames/:DomainName/routingrules",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas.CreateRoutingRuleRequest.mapFields(
        FxStruct.pick(["DomainName"]),
      ),
      query: Schemas.CreateRoutingRuleRequest.mapFields(
        FxStruct.pick(["DomainNameId"]),
      ).pipe(
        FxSchema.encodeKeys({
          DomainNameId: "domainNameId",
        }),
      ),
      payload: Schemas.CreateRoutingRuleRequest.mapFields(
        FxStruct.pick(["actions", "priority", "conditions"]),
      ),
    },
    input: Schemas.CreateRoutingRuleRequest,
    output: Schemas.CreateRoutingRuleResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const createStageOperation = () =>
  ({
    name: "CreateStage",
    method: "POST",
    path: "/v2/apis/:ApiId/stages",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas.CreateStageRequest.mapFields(FxStruct.pick(["ApiId"])),
      payload: Schemas.CreateStageRequest.mapFields(
        FxStruct.pick([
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
    input: Schemas.CreateStageRequest,
    output: Schemas.CreateStageResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const createVpcLinkOperation = () =>
  ({
    name: "CreateVpcLink",
    method: "POST",
    path: "/v2/vpclinks",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas.CreateVpcLinkRequest.mapFields(
        FxStruct.pick(["securityGroupIds", "subnetIds", "tags", "name"]),
      ),
    },
    input: Schemas.CreateVpcLinkRequest,
    output: Schemas.CreateVpcLinkResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteAccessLogSettingsOperation = () =>
  ({
    name: "DeleteAccessLogSettings",
    method: "DELETE",
    path: "/v2/apis/:ApiId/stages/:StageName/accesslogsettings",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteAccessLogSettingsRequest.mapFields(
        FxStruct.pick(["StageName", "ApiId"]),
      ),
    },
    input: Schemas.DeleteAccessLogSettingsRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteApiOperation = () =>
  ({
    name: "DeleteApi",
    method: "DELETE",
    path: "/v2/apis/:ApiId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteApiRequest.mapFields(FxStruct.pick(["ApiId"])),
    },
    input: Schemas.DeleteApiRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteApiMappingOperation = () =>
  ({
    name: "DeleteApiMapping",
    method: "DELETE",
    path: "/v2/domainnames/:DomainName/apimappings/:ApiMappingId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteApiMappingRequest.mapFields(
        FxStruct.pick(["DomainName", "ApiMappingId"]),
      ),
    },
    input: Schemas.DeleteApiMappingRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteAuthorizerOperation = () =>
  ({
    name: "DeleteAuthorizer",
    method: "DELETE",
    path: "/v2/apis/:ApiId/authorizers/:AuthorizerId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteAuthorizerRequest.mapFields(
        FxStruct.pick(["AuthorizerId", "ApiId"]),
      ),
    },
    input: Schemas.DeleteAuthorizerRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteCorsConfigurationOperation = () =>
  ({
    name: "DeleteCorsConfiguration",
    method: "DELETE",
    path: "/v2/apis/:ApiId/cors",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteCorsConfigurationRequest.mapFields(
        FxStruct.pick(["ApiId"]),
      ),
    },
    input: Schemas.DeleteCorsConfigurationRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteDeploymentOperation = () =>
  ({
    name: "DeleteDeployment",
    method: "DELETE",
    path: "/v2/apis/:ApiId/deployments/:DeploymentId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteDeploymentRequest.mapFields(
        FxStruct.pick(["DeploymentId", "ApiId"]),
      ),
    },
    input: Schemas.DeleteDeploymentRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteDomainNameOperation = () =>
  ({
    name: "DeleteDomainName",
    method: "DELETE",
    path: "/v2/domainnames/:DomainName",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas.DeleteDomainNameRequest.mapFields(
        FxStruct.pick(["DomainName"]),
      ),
    },
    input: Schemas.DeleteDomainNameRequest,
    output: HttpApiSchema.Empty(202),
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteIntegrationOperation = () =>
  ({
    name: "DeleteIntegration",
    method: "DELETE",
    path: "/v2/apis/:ApiId/integrations/:IntegrationId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteIntegrationRequest.mapFields(
        FxStruct.pick(["IntegrationId", "ApiId"]),
      ),
    },
    input: Schemas.DeleteIntegrationRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteIntegrationResponseOperation = () =>
  ({
    name: "DeleteIntegrationResponse",
    method: "DELETE",
    path: "/v2/apis/:ApiId/integrations/:IntegrationId/integrationresponses/:IntegrationResponseId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteIntegrationResponseRequest.mapFields(
        FxStruct.pick(["IntegrationResponseId", "IntegrationId", "ApiId"]),
      ),
    },
    input: Schemas.DeleteIntegrationResponseRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteModelOperation = () =>
  ({
    name: "DeleteModel",
    method: "DELETE",
    path: "/v2/apis/:ApiId/models/:ModelId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteModelRequest.mapFields(
        FxStruct.pick(["ApiId", "ModelId"]),
      ),
    },
    input: Schemas.DeleteModelRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const deletePortalOperation = () =>
  ({
    name: "DeletePortal",
    method: "DELETE",
    path: "/v2/portals/:PortalId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeletePortalRequest.mapFields(
        FxStruct.pick(["PortalId"]),
      ),
    },
    input: Schemas.DeletePortalRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      apiGatewayV2ErrorAccessDeniedException,
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const deletePortalProductOperation = () =>
  ({
    name: "DeletePortalProduct",
    method: "DELETE",
    path: "/v2/portalproducts/:PortalProductId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeletePortalProductRequest.mapFields(
        FxStruct.pick(["PortalProductId"]),
      ),
    },
    input: Schemas.DeletePortalProductRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      apiGatewayV2ErrorAccessDeniedException,
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const deletePortalProductSharingPolicyOperation = () =>
  ({
    name: "DeletePortalProductSharingPolicy",
    method: "DELETE",
    path: "/v2/portalproducts/:PortalProductId/sharingpolicy",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeletePortalProductSharingPolicyRequest.mapFields(
        FxStruct.pick(["PortalProductId"]),
      ),
    },
    input: Schemas.DeletePortalProductSharingPolicyRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      apiGatewayV2ErrorAccessDeniedException,
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteProductPageOperation = () =>
  ({
    name: "DeleteProductPage",
    method: "DELETE",
    path: "/v2/portalproducts/:PortalProductId/productpages/:ProductPageId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteProductPageRequest.mapFields(
        FxStruct.pick(["PortalProductId", "ProductPageId"]),
      ),
    },
    input: Schemas.DeleteProductPageRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      apiGatewayV2ErrorAccessDeniedException,
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteProductRestEndpointPageOperation = () =>
  ({
    name: "DeleteProductRestEndpointPage",
    method: "DELETE",
    path: "/v2/portalproducts/:PortalProductId/productrestendpointpages/:ProductRestEndpointPageId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteProductRestEndpointPageRequest.mapFields(
        FxStruct.pick(["PortalProductId", "ProductRestEndpointPageId"]),
      ),
    },
    input: Schemas.DeleteProductRestEndpointPageRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      apiGatewayV2ErrorAccessDeniedException,
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteRouteOperation = () =>
  ({
    name: "DeleteRoute",
    method: "DELETE",
    path: "/v2/apis/:ApiId/routes/:RouteId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteRouteRequest.mapFields(
        FxStruct.pick(["RouteId", "ApiId"]),
      ),
    },
    input: Schemas.DeleteRouteRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteRouteRequestParameterOperation = () =>
  ({
    name: "DeleteRouteRequestParameter",
    method: "DELETE",
    path: "/v2/apis/:ApiId/routes/:RouteId/requestparameters/:RequestParameterKey",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteRouteRequestParameterRequest.mapFields(
        FxStruct.pick(["RequestParameterKey", "RouteId", "ApiId"]),
      ),
    },
    input: Schemas.DeleteRouteRequestParameterRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteRouteResponseOperation = () =>
  ({
    name: "DeleteRouteResponse",
    method: "DELETE",
    path: "/v2/apis/:ApiId/routes/:RouteId/routeresponses/:RouteResponseId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteRouteResponseRequest.mapFields(
        FxStruct.pick(["RouteResponseId", "RouteId", "ApiId"]),
      ),
    },
    input: Schemas.DeleteRouteResponseRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteRouteSettingsOperation = () =>
  ({
    name: "DeleteRouteSettings",
    method: "DELETE",
    path: "/v2/apis/:ApiId/stages/:StageName/routesettings/:RouteKey",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteRouteSettingsRequest.mapFields(
        FxStruct.pick(["StageName", "RouteKey", "ApiId"]),
      ),
    },
    input: Schemas.DeleteRouteSettingsRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteRoutingRuleOperation = () =>
  ({
    name: "DeleteRoutingRule",
    method: "DELETE",
    path: "/v2/domainnames/:DomainName/routingrules/:RoutingRuleId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteRoutingRuleRequest.mapFields(
        FxStruct.pick(["DomainName", "RoutingRuleId"]),
      ),
      query: Schemas.DeleteRoutingRuleRequest.mapFields(
        FxStruct.pick(["DomainNameId"]),
      ).pipe(
        FxSchema.encodeKeys({
          DomainNameId: "domainNameId",
        }),
      ),
    },
    input: Schemas.DeleteRoutingRuleRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteStageOperation = () =>
  ({
    name: "DeleteStage",
    method: "DELETE",
    path: "/v2/apis/:ApiId/stages/:StageName",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DeleteStageRequest.mapFields(
        FxStruct.pick(["StageName", "ApiId"]),
      ),
    },
    input: Schemas.DeleteStageRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteVpcLinkOperation = () =>
  ({
    name: "DeleteVpcLink",
    method: "DELETE",
    path: "/v2/vpclinks/:VpcLinkId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas.DeleteVpcLinkRequest.mapFields(
        FxStruct.pick(["VpcLinkId"]),
      ),
    },
    input: Schemas.DeleteVpcLinkRequest,
    output: HttpApiSchema.Empty(202),
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const disablePortalOperation = () =>
  ({
    name: "DisablePortal",
    method: "DELETE",
    path: "/v2/portals/:PortalId/publish",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.DisablePortalRequest.mapFields(
        FxStruct.pick(["PortalId"]),
      ),
    },
    input: Schemas.DisablePortalRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      apiGatewayV2ErrorAccessDeniedException,
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const exportApiOperation = () =>
  ({
    name: "ExportApi",
    method: "GET",
    path: "/v2/apis/:ApiId/exports/:Specification",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ExportApiRequest.mapFields(
        FxStruct.pick(["Specification", "ApiId"]),
      ),
      query: Schemas.ExportApiRequest.mapFields(
        FxStruct.pick([
          "StageName",
          "IncludeExtensions",
          "ExportVersion",
          "OutputType",
        ]),
      ).pipe(
        FxSchema.encodeKeys({
          StageName: "stageName",
          IncludeExtensions: "includeExtensions",
          ExportVersion: "exportVersion",
          OutputType: "outputType",
        }),
      ),
    },
    input: Schemas.ExportApiRequest,
    output: Schemas.ExportApiResponse.pipe(
      HttpApiSchema.encodeToWithHeaders(
        {
          body: awsHttpBlobBody("body", "application/octet-stream"),
          headers: {},
        },
        {
          decode: (response) =>
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {}),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["body"]),
            headers: FxStruct.renameKeys(value, {}),
          }),
        },
      ),
    ),
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getApiOperation = () =>
  ({
    name: "GetApi",
    method: "GET",
    path: "/v2/apis/:ApiId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetApiRequest.mapFields(FxStruct.pick(["ApiId"])),
    },
    input: Schemas.GetApiRequest,
    output: Schemas.GetApiResponseContent,
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getApiMappingOperation = () =>
  ({
    name: "GetApiMapping",
    method: "GET",
    path: "/v2/domainnames/:DomainName/apimappings/:ApiMappingId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetApiMappingRequest.mapFields(
        FxStruct.pick(["DomainName", "ApiMappingId"]),
      ),
    },
    input: Schemas.GetApiMappingRequest,
    output: Schemas.GetApiMappingResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getApiMappingsOperation = () =>
  ({
    name: "GetApiMappings",
    method: "GET",
    path: "/v2/domainnames/:DomainName/apimappings",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetApiMappingsRequest.mapFields(
        FxStruct.pick(["DomainName"]),
      ),
      query: Schemas.GetApiMappingsRequest.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas.GetApiMappingsRequest,
    output: Schemas.GetApiMappingsResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getApisOperation = () =>
  ({
    name: "GetApis",
    method: "GET",
    path: "/v2/apis",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.GetApisRequest.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas.GetApisRequest,
    output: Schemas.GetApisResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getAuthorizerOperation = () =>
  ({
    name: "GetAuthorizer",
    method: "GET",
    path: "/v2/apis/:ApiId/authorizers/:AuthorizerId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetAuthorizerRequest.mapFields(
        FxStruct.pick(["AuthorizerId", "ApiId"]),
      ),
    },
    input: Schemas.GetAuthorizerRequest,
    output: Schemas.GetAuthorizerResponseContent,
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getAuthorizersOperation = () =>
  ({
    name: "GetAuthorizers",
    method: "GET",
    path: "/v2/apis/:ApiId/authorizers",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetAuthorizersRequest.mapFields(FxStruct.pick(["ApiId"])),
      query: Schemas.GetAuthorizersRequest.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas.GetAuthorizersRequest,
    output: Schemas.GetAuthorizersResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getDeploymentOperation = () =>
  ({
    name: "GetDeployment",
    method: "GET",
    path: "/v2/apis/:ApiId/deployments/:DeploymentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetDeploymentRequest.mapFields(
        FxStruct.pick(["DeploymentId", "ApiId"]),
      ),
    },
    input: Schemas.GetDeploymentRequest,
    output: Schemas.GetDeploymentResponseContent,
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getDeploymentsOperation = () =>
  ({
    name: "GetDeployments",
    method: "GET",
    path: "/v2/apis/:ApiId/deployments",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetDeploymentsRequest.mapFields(FxStruct.pick(["ApiId"])),
      query: Schemas.GetDeploymentsRequest.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas.GetDeploymentsRequest,
    output: Schemas.GetDeploymentsResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getDomainNameOperation = () =>
  ({
    name: "GetDomainName",
    method: "GET",
    path: "/v2/domainnames/:DomainName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetDomainNameRequest.mapFields(
        FxStruct.pick(["DomainName"]),
      ),
    },
    input: Schemas.GetDomainNameRequest,
    output: Schemas.GetDomainNameResponseContent,
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getDomainNamesOperation = () =>
  ({
    name: "GetDomainNames",
    method: "GET",
    path: "/v2/domainnames",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.GetDomainNamesRequest.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas.GetDomainNamesRequest,
    output: Schemas.GetDomainNamesResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getIntegrationOperation = () =>
  ({
    name: "GetIntegration",
    method: "GET",
    path: "/v2/apis/:ApiId/integrations/:IntegrationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetIntegrationRequest.mapFields(
        FxStruct.pick(["IntegrationId", "ApiId"]),
      ),
    },
    input: Schemas.GetIntegrationRequest,
    output: Schemas.GetIntegrationResponseContent,
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getIntegrationResponseOperation = () =>
  ({
    name: "GetIntegrationResponse",
    method: "GET",
    path: "/v2/apis/:ApiId/integrations/:IntegrationId/integrationresponses/:IntegrationResponseId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetIntegrationResponseRequest.mapFields(
        FxStruct.pick(["IntegrationResponseId", "IntegrationId", "ApiId"]),
      ),
    },
    input: Schemas.GetIntegrationResponseRequest,
    output: Schemas.GetIntegrationResponseResponseContent,
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getIntegrationResponsesOperation = () =>
  ({
    name: "GetIntegrationResponses",
    method: "GET",
    path: "/v2/apis/:ApiId/integrations/:IntegrationId/integrationresponses",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetIntegrationResponsesRequest.mapFields(
        FxStruct.pick(["IntegrationId", "ApiId"]),
      ),
      query: Schemas.GetIntegrationResponsesRequest.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas.GetIntegrationResponsesRequest,
    output: Schemas.GetIntegrationResponsesResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getIntegrationsOperation = () =>
  ({
    name: "GetIntegrations",
    method: "GET",
    path: "/v2/apis/:ApiId/integrations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetIntegrationsRequest.mapFields(
        FxStruct.pick(["ApiId"]),
      ),
      query: Schemas.GetIntegrationsRequest.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas.GetIntegrationsRequest,
    output: Schemas.GetIntegrationsResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getModelOperation = () =>
  ({
    name: "GetModel",
    method: "GET",
    path: "/v2/apis/:ApiId/models/:ModelId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetModelRequest.mapFields(
        FxStruct.pick(["ApiId", "ModelId"]),
      ),
    },
    input: Schemas.GetModelRequest,
    output: Schemas.GetModelResponseContent,
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getModelTemplateOperation = () =>
  ({
    name: "GetModelTemplate",
    method: "GET",
    path: "/v2/apis/:ApiId/models/:ModelId/template",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetModelTemplateRequest.mapFields(
        FxStruct.pick(["ApiId", "ModelId"]),
      ),
    },
    input: Schemas.GetModelTemplateRequest,
    output: Schemas.GetModelTemplateResponseContent,
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getModelsOperation = () =>
  ({
    name: "GetModels",
    method: "GET",
    path: "/v2/apis/:ApiId/models",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetModelsRequest.mapFields(FxStruct.pick(["ApiId"])),
      query: Schemas.GetModelsRequest.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas.GetModelsRequest,
    output: Schemas.GetModelsResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getPortalOperation = () =>
  ({
    name: "GetPortal",
    method: "GET",
    path: "/v2/portals/:PortalId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetPortalRequest.mapFields(FxStruct.pick(["PortalId"])),
    },
    input: Schemas.GetPortalRequest,
    output: Schemas.GetPortalResponseContent,
    errors: [
      apiGatewayV2ErrorAccessDeniedException,
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getPortalProductOperation = () =>
  ({
    name: "GetPortalProduct",
    method: "GET",
    path: "/v2/portalproducts/:PortalProductId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetPortalProductRequest.mapFields(
        FxStruct.pick(["PortalProductId"]),
      ),
      query: Schemas.GetPortalProductRequest.mapFields(
        FxStruct.pick(["ResourceOwnerAccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          ResourceOwnerAccountId: "resourceOwnerAccountId",
        }),
      ),
    },
    input: Schemas.GetPortalProductRequest,
    output: Schemas.GetPortalProductResponseContent,
    errors: [
      apiGatewayV2ErrorAccessDeniedException,
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getPortalProductSharingPolicyOperation = () =>
  ({
    name: "GetPortalProductSharingPolicy",
    method: "GET",
    path: "/v2/portalproducts/:PortalProductId/sharingpolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetPortalProductSharingPolicyRequest.mapFields(
        FxStruct.pick(["PortalProductId"]),
      ),
    },
    input: Schemas.GetPortalProductSharingPolicyRequest,
    output: Schemas.GetPortalProductSharingPolicyResponseContent,
    errors: [
      apiGatewayV2ErrorAccessDeniedException,
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getProductPageOperation = () =>
  ({
    name: "GetProductPage",
    method: "GET",
    path: "/v2/portalproducts/:PortalProductId/productpages/:ProductPageId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetProductPageRequest.mapFields(
        FxStruct.pick(["PortalProductId", "ProductPageId"]),
      ),
      query: Schemas.GetProductPageRequest.mapFields(
        FxStruct.pick(["ResourceOwnerAccountId"]),
      ).pipe(
        FxSchema.encodeKeys({
          ResourceOwnerAccountId: "resourceOwnerAccountId",
        }),
      ),
    },
    input: Schemas.GetProductPageRequest,
    output: Schemas.GetProductPageResponseContent,
    errors: [
      apiGatewayV2ErrorAccessDeniedException,
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getProductRestEndpointPageOperation = () =>
  ({
    name: "GetProductRestEndpointPage",
    method: "GET",
    path: "/v2/portalproducts/:PortalProductId/productrestendpointpages/:ProductRestEndpointPageId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetProductRestEndpointPageRequest.mapFields(
        FxStruct.pick(["PortalProductId", "ProductRestEndpointPageId"]),
      ),
      query: Schemas.GetProductRestEndpointPageRequest.mapFields(
        FxStruct.pick(["ResourceOwnerAccountId", "IncludeRawDisplayContent"]),
      ).pipe(
        FxSchema.encodeKeys({
          ResourceOwnerAccountId: "resourceOwnerAccountId",
          IncludeRawDisplayContent: "includeRawDisplayContent",
        }),
      ),
    },
    input: Schemas.GetProductRestEndpointPageRequest,
    output: Schemas.GetProductRestEndpointPageResponseContent,
    errors: [
      apiGatewayV2ErrorAccessDeniedException,
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getRouteOperation = () =>
  ({
    name: "GetRoute",
    method: "GET",
    path: "/v2/apis/:ApiId/routes/:RouteId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetRouteRequest.mapFields(
        FxStruct.pick(["RouteId", "ApiId"]),
      ),
    },
    input: Schemas.GetRouteRequest,
    output: Schemas.GetRouteResponseContent,
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getRouteResponseOperation = () =>
  ({
    name: "GetRouteResponse",
    method: "GET",
    path: "/v2/apis/:ApiId/routes/:RouteId/routeresponses/:RouteResponseId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetRouteResponseRequest.mapFields(
        FxStruct.pick(["RouteResponseId", "RouteId", "ApiId"]),
      ),
    },
    input: Schemas.GetRouteResponseRequest,
    output: Schemas.GetRouteResponseResponseContent,
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getRouteResponsesOperation = () =>
  ({
    name: "GetRouteResponses",
    method: "GET",
    path: "/v2/apis/:ApiId/routes/:RouteId/routeresponses",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetRouteResponsesRequest.mapFields(
        FxStruct.pick(["RouteId", "ApiId"]),
      ),
      query: Schemas.GetRouteResponsesRequest.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas.GetRouteResponsesRequest,
    output: Schemas.GetRouteResponsesResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getRoutesOperation = () =>
  ({
    name: "GetRoutes",
    method: "GET",
    path: "/v2/apis/:ApiId/routes",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetRoutesRequest.mapFields(FxStruct.pick(["ApiId"])),
      query: Schemas.GetRoutesRequest.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas.GetRoutesRequest,
    output: Schemas.GetRoutesResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getRoutingRuleOperation = () =>
  ({
    name: "GetRoutingRule",
    method: "GET",
    path: "/v2/domainnames/:DomainName/routingrules/:RoutingRuleId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetRoutingRuleRequest.mapFields(
        FxStruct.pick(["DomainName", "RoutingRuleId"]),
      ),
      query: Schemas.GetRoutingRuleRequest.mapFields(
        FxStruct.pick(["DomainNameId"]),
      ).pipe(
        FxSchema.encodeKeys({
          DomainNameId: "domainNameId",
        }),
      ),
    },
    input: Schemas.GetRoutingRuleRequest,
    output: Schemas.GetRoutingRuleResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getStageOperation = () =>
  ({
    name: "GetStage",
    method: "GET",
    path: "/v2/apis/:ApiId/stages/:StageName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetStageRequest.mapFields(
        FxStruct.pick(["StageName", "ApiId"]),
      ),
    },
    input: Schemas.GetStageRequest,
    output: Schemas.GetStageResponseContent,
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getStagesOperation = () =>
  ({
    name: "GetStages",
    method: "GET",
    path: "/v2/apis/:ApiId/stages",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetStagesRequest.mapFields(FxStruct.pick(["ApiId"])),
      query: Schemas.GetStagesRequest.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas.GetStagesRequest,
    output: Schemas.GetStagesResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getTagsOperation = () =>
  ({
    name: "GetTags",
    method: "GET",
    path: "/v2/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetTagsRequest.mapFields(FxStruct.pick(["ResourceArn"])),
    },
    input: Schemas.GetTagsRequest,
    output: Schemas.GetTagsResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getVpcLinkOperation = () =>
  ({
    name: "GetVpcLink",
    method: "GET",
    path: "/v2/vpclinks/:VpcLinkId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetVpcLinkRequest.mapFields(FxStruct.pick(["VpcLinkId"])),
    },
    input: Schemas.GetVpcLinkRequest,
    output: Schemas.GetVpcLinkResponseContent,
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const getVpcLinksOperation = () =>
  ({
    name: "GetVpcLinks",
    method: "GET",
    path: "/v2/vpclinks",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.GetVpcLinksRequest.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas.GetVpcLinksRequest,
    output: Schemas.GetVpcLinksResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const importApiOperation = () =>
  ({
    name: "ImportApi",
    method: "PUT",
    path: "/v2/apis",
    rest: {
      status: 201,
    },
    requestFields: {
      query: Schemas.ImportApiRequest.mapFields(
        FxStruct.pick(["FailOnWarnings", "Basepath"]),
      ).pipe(
        FxSchema.encodeKeys({
          FailOnWarnings: "failOnWarnings",
          Basepath: "basepath",
        }),
      ),
      payload: Schemas.ImportApiRequest.mapFields(FxStruct.pick(["body"])),
    },
    input: Schemas.ImportApiRequest,
    output: Schemas.ImportApiResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const listPortalProductsOperation = () =>
  ({
    name: "ListPortalProducts",
    method: "GET",
    path: "/v2/portalproducts",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListPortalProductsRequest.mapFields(
        FxStruct.pick(["NextToken", "MaxResults", "ResourceOwner"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ResourceOwner: "resourceOwner",
        }),
      ),
    },
    input: Schemas.ListPortalProductsRequest,
    output: Schemas.ListPortalProductsResponseContent,
    errors: [
      apiGatewayV2ErrorAccessDeniedException,
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const listPortalsOperation = () =>
  ({
    name: "ListPortals",
    method: "GET",
    path: "/v2/portals",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas.ListPortalsRequest.mapFields(
        FxStruct.pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas.ListPortalsRequest,
    output: Schemas.ListPortalsResponseContent,
    errors: [
      apiGatewayV2ErrorAccessDeniedException,
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const listProductPagesOperation = () =>
  ({
    name: "ListProductPages",
    method: "GET",
    path: "/v2/portalproducts/:PortalProductId/productpages",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListProductPagesRequest.mapFields(
        FxStruct.pick(["PortalProductId"]),
      ),
      query: Schemas.ListProductPagesRequest.mapFields(
        FxStruct.pick(["NextToken", "ResourceOwnerAccountId", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          ResourceOwnerAccountId: "resourceOwnerAccountId",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas.ListProductPagesRequest,
    output: Schemas.ListProductPagesResponseContent,
    errors: [
      apiGatewayV2ErrorAccessDeniedException,
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const listProductRestEndpointPagesOperation = () =>
  ({
    name: "ListProductRestEndpointPages",
    method: "GET",
    path: "/v2/portalproducts/:PortalProductId/productrestendpointpages",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListProductRestEndpointPagesRequest.mapFields(
        FxStruct.pick(["PortalProductId"]),
      ),
      query: Schemas.ListProductRestEndpointPagesRequest.mapFields(
        FxStruct.pick(["NextToken", "ResourceOwnerAccountId", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          NextToken: "nextToken",
          ResourceOwnerAccountId: "resourceOwnerAccountId",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas.ListProductRestEndpointPagesRequest,
    output: Schemas.ListProductRestEndpointPagesResponseContent,
    errors: [
      apiGatewayV2ErrorAccessDeniedException,
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const listRoutingRulesOperation = () =>
  ({
    name: "ListRoutingRules",
    method: "GET",
    path: "/v2/domainnames/:DomainName/routingrules",
    pagination: {
      inputToken: "NextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.ListRoutingRulesRequest.mapFields(
        FxStruct.pick(["DomainName"]),
      ),
      query: Schemas.ListRoutingRulesRequest.mapFields(
        FxStruct.pick(["DomainNameId", "NextToken", "MaxResults"]),
      ).pipe(
        FxSchema.encodeKeys({
          DomainNameId: "domainNameId",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas.ListRoutingRulesRequest,
    output: Schemas.ListRoutingRulesResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const previewPortalOperation = () =>
  ({
    name: "PreviewPortal",
    method: "POST",
    path: "/v2/portals/:PortalId/preview",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas.PreviewPortalRequest.mapFields(
        FxStruct.pick(["PortalId"]),
      ),
    },
    input: Schemas.PreviewPortalRequest,
    output: HttpApiSchema.Empty(202),
    errors: [
      apiGatewayV2ErrorAccessDeniedException,
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const publishPortalOperation = () =>
  ({
    name: "PublishPortal",
    method: "POST",
    path: "/v2/portals/:PortalId/publish",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas.PublishPortalRequest.mapFields(
        FxStruct.pick(["PortalId"]),
      ),
      payload: Schemas.PublishPortalRequest.mapFields(
        FxStruct.pick(["description"]),
      ),
    },
    input: Schemas.PublishPortalRequest,
    output: HttpApiSchema.Empty(202),
    errors: [
      apiGatewayV2ErrorAccessDeniedException,
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const putPortalProductSharingPolicyOperation = () =>
  ({
    name: "PutPortalProductSharingPolicy",
    method: "PUT",
    path: "/v2/portalproducts/:PortalProductId/sharingpolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.PutPortalProductSharingPolicyRequest.mapFields(
        FxStruct.pick(["PortalProductId"]),
      ),
      payload: Schemas.PutPortalProductSharingPolicyRequest.mapFields(
        FxStruct.pick(["policyDocument"]),
      ),
    },
    input: Schemas.PutPortalProductSharingPolicyRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      apiGatewayV2ErrorAccessDeniedException,
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const putRoutingRuleOperation = () =>
  ({
    name: "PutRoutingRule",
    method: "PUT",
    path: "/v2/domainnames/:DomainName/routingrules/:RoutingRuleId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.PutRoutingRuleRequest.mapFields(
        FxStruct.pick(["DomainName", "RoutingRuleId"]),
      ),
      query: Schemas.PutRoutingRuleRequest.mapFields(
        FxStruct.pick(["DomainNameId"]),
      ).pipe(
        FxSchema.encodeKeys({
          DomainNameId: "domainNameId",
        }),
      ),
      payload: Schemas.PutRoutingRuleRequest.mapFields(
        FxStruct.pick(["actions", "priority", "conditions"]),
      ),
    },
    input: Schemas.PutRoutingRuleRequest,
    output: Schemas.PutRoutingRuleResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const reimportApiOperation = () =>
  ({
    name: "ReimportApi",
    method: "PUT",
    path: "/v2/apis/:ApiId",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas.ReimportApiRequest.mapFields(FxStruct.pick(["ApiId"])),
      query: Schemas.ReimportApiRequest.mapFields(
        FxStruct.pick(["FailOnWarnings", "Basepath"]),
      ).pipe(
        FxSchema.encodeKeys({
          FailOnWarnings: "failOnWarnings",
          Basepath: "basepath",
        }),
      ),
      payload: Schemas.ReimportApiRequest.mapFields(FxStruct.pick(["body"])),
    },
    input: Schemas.ReimportApiRequest,
    output: Schemas.ReimportApiResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const resetAuthorizersCacheOperation = () =>
  ({
    name: "ResetAuthorizersCache",
    method: "DELETE",
    path: "/v2/apis/:ApiId/stages/:StageName/cache/authorizers",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.ResetAuthorizersCacheRequest.mapFields(
        FxStruct.pick(["StageName", "ApiId"]),
      ),
    },
    input: Schemas.ResetAuthorizersCacheRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/v2/tags/:ResourceArn",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas.TagResourceRequest.mapFields(
        FxStruct.pick(["ResourceArn"]),
      ),
      payload: Schemas.TagResourceRequest.mapFields(FxStruct.pick(["tags"])),
    },
    input: Schemas.TagResourceRequest,
    output: HttpApiSchema.Empty(201),
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/v2/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas.UntagResourceRequest.mapFields(
        FxStruct.pick(["ResourceArn"]),
      ),
      query: Schemas.UntagResourceRequest.mapFields(
        FxStruct.pick(["TagKeys"]),
      ).pipe(
        FxSchema.encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas.UntagResourceRequest,
    output: HttpApiSchema.Empty(204),
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const updateApiOperation = () =>
  ({
    name: "UpdateApi",
    method: "PATCH",
    path: "/v2/apis/:ApiId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateApiRequest.mapFields(FxStruct.pick(["ApiId"])),
      payload: Schemas.UpdateApiRequest.mapFields(
        FxStruct.pick([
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
    input: Schemas.UpdateApiRequest,
    output: Schemas.UpdateApiResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const updateApiMappingOperation = () =>
  ({
    name: "UpdateApiMapping",
    method: "PATCH",
    path: "/v2/domainnames/:DomainName/apimappings/:ApiMappingId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateApiMappingRequest.mapFields(
        FxStruct.pick(["DomainName", "ApiMappingId"]),
      ),
      payload: Schemas.UpdateApiMappingRequest.mapFields(
        FxStruct.pick(["stage", "apiMappingKey", "apiId"]),
      ),
    },
    input: Schemas.UpdateApiMappingRequest,
    output: Schemas.UpdateApiMappingResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const updateAuthorizerOperation = () =>
  ({
    name: "UpdateAuthorizer",
    method: "PATCH",
    path: "/v2/apis/:ApiId/authorizers/:AuthorizerId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateAuthorizerRequest.mapFields(
        FxStruct.pick(["AuthorizerId", "ApiId"]),
      ),
      payload: Schemas.UpdateAuthorizerRequest.mapFields(
        FxStruct.pick([
          "identityValidationExpression",
          "authorizerCredentialsArn",
          "authorizerUri",
          "authorizerType",
          "jwtConfiguration",
          "authorizerResultTtlInSeconds",
          "authorizerPayloadFormatVersion",
          "identitySource",
          "enableSimpleResponses",
          "name",
        ]),
      ),
    },
    input: Schemas.UpdateAuthorizerRequest,
    output: Schemas.UpdateAuthorizerResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const updateDeploymentOperation = () =>
  ({
    name: "UpdateDeployment",
    method: "PATCH",
    path: "/v2/apis/:ApiId/deployments/:DeploymentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateDeploymentRequest.mapFields(
        FxStruct.pick(["DeploymentId", "ApiId"]),
      ),
      payload: Schemas.UpdateDeploymentRequest.mapFields(
        FxStruct.pick(["description"]),
      ),
    },
    input: Schemas.UpdateDeploymentRequest,
    output: Schemas.UpdateDeploymentResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const updateDomainNameOperation = () =>
  ({
    name: "UpdateDomainName",
    method: "PATCH",
    path: "/v2/domainnames/:DomainName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateDomainNameRequest.mapFields(
        FxStruct.pick(["DomainName"]),
      ),
      payload: Schemas.UpdateDomainNameRequest.mapFields(
        FxStruct.pick([
          "mutualTlsAuthentication",
          "routingMode",
          "domainNameConfigurations",
        ]),
      ),
    },
    input: Schemas.UpdateDomainNameRequest,
    output: Schemas.UpdateDomainNameResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const updateIntegrationOperation = () =>
  ({
    name: "UpdateIntegration",
    method: "PATCH",
    path: "/v2/apis/:ApiId/integrations/:IntegrationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateIntegrationRequest.mapFields(
        FxStruct.pick(["IntegrationId", "ApiId"]),
      ),
      payload: Schemas.UpdateIntegrationRequest.mapFields(
        FxStruct.pick([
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
    input: Schemas.UpdateIntegrationRequest,
    output: Schemas.UpdateIntegrationResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const updateIntegrationResponseOperation = () =>
  ({
    name: "UpdateIntegrationResponse",
    method: "PATCH",
    path: "/v2/apis/:ApiId/integrations/:IntegrationId/integrationresponses/:IntegrationResponseId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateIntegrationResponseRequest.mapFields(
        FxStruct.pick(["IntegrationResponseId", "IntegrationId", "ApiId"]),
      ),
      payload: Schemas.UpdateIntegrationResponseRequest.mapFields(
        FxStruct.pick([
          "responseTemplates",
          "templateSelectionExpression",
          "responseParameters",
          "contentHandlingStrategy",
          "integrationResponseKey",
        ]),
      ),
    },
    input: Schemas.UpdateIntegrationResponseRequest,
    output: Schemas.UpdateIntegrationResponseResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const updateModelOperation = () =>
  ({
    name: "UpdateModel",
    method: "PATCH",
    path: "/v2/apis/:ApiId/models/:ModelId",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas.UpdateModelRequest.mapFields(
        FxStruct.pick(["ApiId", "ModelId"]),
      ),
      payload: Schemas.UpdateModelRequest.mapFields(
        FxStruct.pick(["description", "contentType", "schema", "name"]),
      ),
    },
    input: Schemas.UpdateModelRequest,
    output: Schemas.UpdateModelResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const updatePortalOperation = () =>
  ({
    name: "UpdatePortal",
    method: "PATCH",
    path: "/v2/portals/:PortalId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdatePortalRequest.mapFields(
        FxStruct.pick(["PortalId"]),
      ),
      payload: Schemas.UpdatePortalRequest.mapFields(
        FxStruct.pick([
          "authorization",
          "logoUri",
          "includedPortalProductArns",
          "rumAppMonitorName",
          "portalContent",
          "endpointConfiguration",
        ]),
      ),
    },
    input: Schemas.UpdatePortalRequest,
    output: Schemas.UpdatePortalResponseContent,
    errors: [
      apiGatewayV2ErrorAccessDeniedException,
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const updatePortalProductOperation = () =>
  ({
    name: "UpdatePortalProduct",
    method: "PATCH",
    path: "/v2/portalproducts/:PortalProductId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdatePortalProductRequest.mapFields(
        FxStruct.pick(["PortalProductId"]),
      ),
      payload: Schemas.UpdatePortalProductRequest.mapFields(
        FxStruct.pick(["description", "displayOrder", "displayName"]),
      ),
    },
    input: Schemas.UpdatePortalProductRequest,
    output: Schemas.UpdatePortalProductResponseContent,
    errors: [
      apiGatewayV2ErrorAccessDeniedException,
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const updateProductPageOperation = () =>
  ({
    name: "UpdateProductPage",
    method: "PATCH",
    path: "/v2/portalproducts/:PortalProductId/productpages/:ProductPageId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateProductPageRequest.mapFields(
        FxStruct.pick(["PortalProductId", "ProductPageId"]),
      ),
      payload: Schemas.UpdateProductPageRequest.mapFields(
        FxStruct.pick(["displayContent"]),
      ),
    },
    input: Schemas.UpdateProductPageRequest,
    output: Schemas.UpdateProductPageResponseContent,
    errors: [
      apiGatewayV2ErrorAccessDeniedException,
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const updateProductRestEndpointPageOperation = () =>
  ({
    name: "UpdateProductRestEndpointPage",
    method: "PATCH",
    path: "/v2/portalproducts/:PortalProductId/productrestendpointpages/:ProductRestEndpointPageId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateProductRestEndpointPageRequest.mapFields(
        FxStruct.pick(["PortalProductId", "ProductRestEndpointPageId"]),
      ),
      payload: Schemas.UpdateProductRestEndpointPageRequest.mapFields(
        FxStruct.pick(["tryItState", "displayContent"]),
      ),
    },
    input: Schemas.UpdateProductRestEndpointPageRequest,
    output: Schemas.UpdateProductRestEndpointPageResponseContent,
    errors: [
      apiGatewayV2ErrorAccessDeniedException,
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const updateRouteOperation = () =>
  ({
    name: "UpdateRoute",
    method: "PATCH",
    path: "/v2/apis/:ApiId/routes/:RouteId",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas.UpdateRouteRequest.mapFields(
        FxStruct.pick(["RouteId", "ApiId"]),
      ),
      payload: Schemas.UpdateRouteRequest.mapFields(
        FxStruct.pick([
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
    input: Schemas.UpdateRouteRequest,
    output: Schemas.UpdateRouteResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const updateRouteResponseOperation = () =>
  ({
    name: "UpdateRouteResponse",
    method: "PATCH",
    path: "/v2/apis/:ApiId/routes/:RouteId/routeresponses/:RouteResponseId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateRouteResponseRequest.mapFields(
        FxStruct.pick(["RouteResponseId", "RouteId", "ApiId"]),
      ),
      payload: Schemas.UpdateRouteResponseRequest.mapFields(
        FxStruct.pick([
          "routeResponseKey",
          "responseParameters",
          "modelSelectionExpression",
          "responseModels",
        ]),
      ),
    },
    input: Schemas.UpdateRouteResponseRequest,
    output: Schemas.UpdateRouteResponseResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const updateStageOperation = () =>
  ({
    name: "UpdateStage",
    method: "PATCH",
    path: "/v2/apis/:ApiId/stages/:StageName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateStageRequest.mapFields(
        FxStruct.pick(["StageName", "ApiId"]),
      ),
      payload: Schemas.UpdateStageRequest.mapFields(
        FxStruct.pick([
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
    input: Schemas.UpdateStageRequest,
    output: Schemas.UpdateStageResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorConflictException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

const updateVpcLinkOperation = () =>
  ({
    name: "UpdateVpcLink",
    method: "PATCH",
    path: "/v2/vpclinks/:VpcLinkId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateVpcLinkRequest.mapFields(
        FxStruct.pick(["VpcLinkId"]),
      ),
      payload: Schemas.UpdateVpcLinkRequest.mapFields(FxStruct.pick(["name"])),
    },
    input: Schemas.UpdateVpcLinkRequest,
    output: Schemas.UpdateVpcLinkResponseContent,
    errors: [
      apiGatewayV2ErrorBadRequestException,
      apiGatewayV2ErrorNotFoundException,
      apiGatewayV2ErrorTooManyRequestsException,
    ],
  }) as const;

/** Creates an Api resource. */
export const makeCreateApi = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(createApiOperation()),
  );

/** Creates an API mapping. */
export const makeCreateApiMapping = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(createApiMappingOperation()),
  );

/** Creates an Authorizer for an API. */
export const makeCreateAuthorizer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(createAuthorizerOperation()),
  );

/** Creates a Deployment for an API. */
export const makeCreateDeployment = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(createDeploymentOperation()),
  );

/** Creates a domain name. */
export const makeCreateDomainName = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(createDomainNameOperation()),
  );

/** Creates an Integration. */
export const makeCreateIntegration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(createIntegrationOperation()),
  );

/** Creates an IntegrationResponses. */
export const makeCreateIntegrationResponse = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(
      createIntegrationResponseOperation(),
    ),
  );

/** Creates a Model for an API. */
export const makeCreateModel = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(createModelOperation()),
  );

/** Creates a portal. */
export const makeCreatePortal = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(createPortalOperation()),
  );

/** Creates a new portal product. */
export const makeCreatePortalProduct = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(createPortalProductOperation()),
  );

/** Creates a new product page for a portal product. */
export const makeCreateProductPage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(createProductPageOperation()),
  );

/** Creates a product REST endpoint page for a portal product. */
export const makeCreateProductRestEndpointPage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(
      createProductRestEndpointPageOperation(),
    ),
  );

/** Creates a Route for an API. */
export const makeCreateRoute = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(createRouteOperation()),
  );

/** Creates a RouteResponse for a Route. */
export const makeCreateRouteResponse = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(createRouteResponseOperation()),
  );

/** Creates a RoutingRule. */
export const makeCreateRoutingRule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(createRoutingRuleOperation()),
  );

/** Creates a Stage for an API. */
export const makeCreateStage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(createStageOperation()),
  );

/** Creates a VPC link. */
export const makeCreateVpcLink = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(createVpcLinkOperation()),
  );

/** Deletes the AccessLogSettings for a Stage. To disable access logging for a Stage, delete its AccessLogSettings. Success means AWS accepted the request. */
export const makeDeleteAccessLogSettings = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(deleteAccessLogSettingsOperation()),
  );

/** Deletes an Api resource. Success means AWS accepted the request. */
export const makeDeleteApi = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(deleteApiOperation()),
  );

/** Deletes an API mapping. Success means AWS accepted the request. */
export const makeDeleteApiMapping = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(deleteApiMappingOperation()),
  );

/** Deletes an Authorizer. Success means AWS accepted the request. */
export const makeDeleteAuthorizer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(deleteAuthorizerOperation()),
  );

/** Deletes a CORS configuration. Success means AWS accepted the request. */
export const makeDeleteCorsConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(deleteCorsConfigurationOperation()),
  );

/** Deletes a Deployment. Success means AWS accepted the request. */
export const makeDeleteDeployment = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(deleteDeploymentOperation()),
  );

/** Deletes a domain name. Success means AWS accepted the request. */
export const makeDeleteDomainName = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(deleteDomainNameOperation()),
  );

/** Deletes an Integration. Success means AWS accepted the request. */
export const makeDeleteIntegration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(deleteIntegrationOperation()),
  );

/** Deletes an IntegrationResponses. Success means AWS accepted the request. */
export const makeDeleteIntegrationResponse = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(
      deleteIntegrationResponseOperation(),
    ),
  );

/** Deletes a Model. Success means AWS accepted the request. */
export const makeDeleteModel = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(deleteModelOperation()),
  );

/** Deletes a portal. Success means AWS accepted the request. */
export const makeDeletePortal = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(deletePortalOperation()),
  );

/** Deletes a portal product. Success means AWS accepted the request. */
export const makeDeletePortalProduct = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(deletePortalProductOperation()),
  );

/** Deletes the sharing policy for a portal product. Success means AWS accepted the request. */
export const makeDeletePortalProductSharingPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(
      deletePortalProductSharingPolicyOperation(),
    ),
  );

/** Deletes a product page of a portal product. Success means AWS accepted the request. */
export const makeDeleteProductPage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(deleteProductPageOperation()),
  );

/** Deletes a product REST endpoint page. Success means AWS accepted the request. */
export const makeDeleteProductRestEndpointPage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(
      deleteProductRestEndpointPageOperation(),
    ),
  );

/** Deletes a Route. Success means AWS accepted the request. */
export const makeDeleteRoute = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(deleteRouteOperation()),
  );

/** Deletes a route request parameter. Supported only for WebSocket APIs. Success means AWS accepted the request. */
export const makeDeleteRouteRequestParameter = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(
      deleteRouteRequestParameterOperation(),
    ),
  );

/** Deletes a RouteResponse. Success means AWS accepted the request. */
export const makeDeleteRouteResponse = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(deleteRouteResponseOperation()),
  );

/** Deletes the RouteSettings for a stage. Success means AWS accepted the request. */
export const makeDeleteRouteSettings = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(deleteRouteSettingsOperation()),
  );

/** Deletes a routing rule. Success means AWS accepted the request. */
export const makeDeleteRoutingRule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(deleteRoutingRuleOperation()),
  );

/** Deletes a Stage. Success means AWS accepted the request. */
export const makeDeleteStage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(deleteStageOperation()),
  );

/** Deletes a VPC link. Success means AWS accepted the request. */
export const makeDeleteVpcLink = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(deleteVpcLinkOperation()),
  );

/** Deletes the publication of a portal portal. Success means AWS accepted the request. */
export const makeDisablePortal = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(disablePortalOperation()),
  );

/** The exportApi function calls AWS ExportApi. */
export const makeExportApi = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(exportApiOperation()),
  );

/** Gets an Api resource. */
export const makeGetApi = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getApiOperation()),
  );

/** Gets an API mapping. */
export const makeGetApiMapping = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getApiMappingOperation()),
  );

/** Gets API mappings. */
export const makeGetApiMappings = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getApiMappingsOperation()),
  );

/** Gets a collection of Api resources. */
export const makeGetApis = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getApisOperation()),
  );

/** Gets an Authorizer. */
export const makeGetAuthorizer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getAuthorizerOperation()),
  );

/** Gets the Authorizers for an API. */
export const makeGetAuthorizers = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getAuthorizersOperation()),
  );

/** Gets a Deployment. */
export const makeGetDeployment = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getDeploymentOperation()),
  );

/** Gets the Deployments for an API. */
export const makeGetDeployments = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getDeploymentsOperation()),
  );

/** Gets a domain name. */
export const makeGetDomainName = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getDomainNameOperation()),
  );

/** Gets the domain names for an AWS account. */
export const makeGetDomainNames = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getDomainNamesOperation()),
  );

/** Gets an Integration. */
export const makeGetIntegration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getIntegrationOperation()),
  );

/** Gets an IntegrationResponses. */
export const makeGetIntegrationResponse = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getIntegrationResponseOperation()),
  );

/** Gets the IntegrationResponses for an Integration. */
export const makeGetIntegrationResponses = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getIntegrationResponsesOperation()),
  );

/** Gets the Integrations for an API. */
export const makeGetIntegrations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getIntegrationsOperation()),
  );

/** Gets a Model. */
export const makeGetModel = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getModelOperation()),
  );

/** Gets a model template. */
export const makeGetModelTemplate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getModelTemplateOperation()),
  );

/** Gets the Models for an API. */
export const makeGetModels = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getModelsOperation()),
  );

/** Gets a portal. */
export const makeGetPortal = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getPortalOperation()),
  );

/** Gets a portal product. */
export const makeGetPortalProduct = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getPortalProductOperation()),
  );

/** Gets the sharing policy for a portal product. */
export const makeGetPortalProductSharingPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(
      getPortalProductSharingPolicyOperation(),
    ),
  );

/** Gets a product page of a portal product. */
export const makeGetProductPage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getProductPageOperation()),
  );

/** Gets a product REST endpoint page. */
export const makeGetProductRestEndpointPage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(
      getProductRestEndpointPageOperation(),
    ),
  );

/** Gets a Route. */
export const makeGetRoute = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getRouteOperation()),
  );

/** Gets a RouteResponse. */
export const makeGetRouteResponse = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getRouteResponseOperation()),
  );

/** Gets the RouteResponses for a Route. */
export const makeGetRouteResponses = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getRouteResponsesOperation()),
  );

/** Gets the Routes for an API. */
export const makeGetRoutes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getRoutesOperation()),
  );

/** Gets a routing rule. */
export const makeGetRoutingRule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getRoutingRuleOperation()),
  );

/** Gets a Stage. */
export const makeGetStage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getStageOperation()),
  );

/** Gets the Stages for an API. */
export const makeGetStages = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getStagesOperation()),
  );

/** Gets a collection of Tag resources. */
export const makeGetTags = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getTagsOperation()),
  );

/** Gets a VPC link. */
export const makeGetVpcLink = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getVpcLinkOperation()),
  );

/** Gets a collection of VPC links. */
export const makeGetVpcLinks = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(getVpcLinksOperation()),
  );

/** Imports an API. */
export const makeImportApi = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(importApiOperation()),
  );

/** Lists portal products. */
export const makeListPortalProducts = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(listPortalProductsOperation()),
  );

/** Lists portals. */
export const makeListPortals = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(listPortalsOperation()),
  );

/** Lists the product pages for a portal product. */
export const makeListProductPages = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(listProductPagesOperation()),
  );

/** Lists the product REST endpoint pages of a portal product. */
export const makeListProductRestEndpointPages = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(
      listProductRestEndpointPagesOperation(),
    ),
  );

/** Lists routing rules. This call returns one page. Use listRoutingRulesPages to read subsequent pages. */
export const makeListRoutingRules = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(listRoutingRulesOperation()),
  );

/** Creates a portal preview. Success means AWS accepted the request. */
export const makePreviewPortal = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(previewPortalOperation()),
  );

/** Publishes a portal. Success means AWS accepted the request. */
export const makePublishPortal = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(publishPortalOperation()),
  );

/** Updates the sharing policy for a portal product. Success means AWS accepted the request. */
export const makePutPortalProductSharingPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(
      putPortalProductSharingPolicyOperation(),
    ),
  );

/** Updates a routing rule. */
export const makePutRoutingRule = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(putRoutingRuleOperation()),
  );

/** Puts an Api resource. */
export const makeReimportApi = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(reimportApiOperation()),
  );

/** Resets all authorizer cache entries on a stage. Supported only for HTTP APIs. Success means AWS accepted the request. */
export const makeResetAuthorizersCache = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(resetAuthorizersCacheOperation()),
  );

/** Creates a new Tag resource to represent a tag. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(tagResourceOperation()),
  );

/** Deletes a Tag. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(untagResourceOperation()),
  );

/** Updates an Api resource. */
export const makeUpdateApi = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(updateApiOperation()),
  );

/** The API mapping. */
export const makeUpdateApiMapping = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(updateApiMappingOperation()),
  );

/** Updates an Authorizer. */
export const makeUpdateAuthorizer = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(updateAuthorizerOperation()),
  );

/** Updates a Deployment. */
export const makeUpdateDeployment = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(updateDeploymentOperation()),
  );

/** Updates a domain name. */
export const makeUpdateDomainName = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(updateDomainNameOperation()),
  );

/** Updates an Integration. */
export const makeUpdateIntegration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(updateIntegrationOperation()),
  );

/** Updates an IntegrationResponses. */
export const makeUpdateIntegrationResponse = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(
      updateIntegrationResponseOperation(),
    ),
  );

/** Updates a Model. */
export const makeUpdateModel = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(updateModelOperation()),
  );

/** Updates a portal. */
export const makeUpdatePortal = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(updatePortalOperation()),
  );

/** Updates the portal product. */
export const makeUpdatePortalProduct = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(updatePortalProductOperation()),
  );

/** Updates a product page of a portal product. */
export const makeUpdateProductPage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(updateProductPageOperation()),
  );

/** Updates a product REST endpoint page. */
export const makeUpdateProductRestEndpointPage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(
      updateProductRestEndpointPageOperation(),
    ),
  );

/** Updates a Route. */
export const makeUpdateRoute = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(updateRouteOperation()),
  );

/** Updates a RouteResponse. */
export const makeUpdateRouteResponse = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(updateRouteResponseOperation()),
  );

/** Updates a Stage. */
export const makeUpdateStage = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(updateStageOperation()),
  );

/** Updates a VPC link. */
export const makeUpdateVpcLink = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(apiGatewayV2Service)(updateVpcLinkOperation()),
  );

/** The makeApiGatewayV2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeApiGatewayV2Client = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(apiGatewayV2Service);
    const bindOperationPages = aws.bindOperationPages(apiGatewayV2Service);
    const listRoutingRulesOperationDefinition = listRoutingRulesOperation();
    return {
      /** Creates an Api resource. */
      createApi: bindOperation(createApiOperation()),
      /** Creates an API mapping. */
      createApiMapping: bindOperation(createApiMappingOperation()),
      /** Creates an Authorizer for an API. */
      createAuthorizer: bindOperation(createAuthorizerOperation()),
      /** Creates a Deployment for an API. */
      createDeployment: bindOperation(createDeploymentOperation()),
      /** Creates a domain name. */
      createDomainName: bindOperation(createDomainNameOperation()),
      /** Creates an Integration. */
      createIntegration: bindOperation(createIntegrationOperation()),
      /** Creates an IntegrationResponses. */
      createIntegrationResponse: bindOperation(
        createIntegrationResponseOperation(),
      ),
      /** Creates a Model for an API. */
      createModel: bindOperation(createModelOperation()),
      /** Creates a portal. */
      createPortal: bindOperation(createPortalOperation()),
      /** Creates a new portal product. */
      createPortalProduct: bindOperation(createPortalProductOperation()),
      /** Creates a new product page for a portal product. */
      createProductPage: bindOperation(createProductPageOperation()),
      /** Creates a product REST endpoint page for a portal product. */
      createProductRestEndpointPage: bindOperation(
        createProductRestEndpointPageOperation(),
      ),
      /** Creates a Route for an API. */
      createRoute: bindOperation(createRouteOperation()),
      /** Creates a RouteResponse for a Route. */
      createRouteResponse: bindOperation(createRouteResponseOperation()),
      /** Creates a RoutingRule. */
      createRoutingRule: bindOperation(createRoutingRuleOperation()),
      /** Creates a Stage for an API. */
      createStage: bindOperation(createStageOperation()),
      /** Creates a VPC link. */
      createVpcLink: bindOperation(createVpcLinkOperation()),
      /** Deletes the AccessLogSettings for a Stage. To disable access logging for a Stage, delete its AccessLogSettings. Success means AWS accepted the request. */
      deleteAccessLogSettings: bindOperation(
        deleteAccessLogSettingsOperation(),
      ),
      /** Deletes an Api resource. Success means AWS accepted the request. */
      deleteApi: bindOperation(deleteApiOperation()),
      /** Deletes an API mapping. Success means AWS accepted the request. */
      deleteApiMapping: bindOperation(deleteApiMappingOperation()),
      /** Deletes an Authorizer. Success means AWS accepted the request. */
      deleteAuthorizer: bindOperation(deleteAuthorizerOperation()),
      /** Deletes a CORS configuration. Success means AWS accepted the request. */
      deleteCorsConfiguration: bindOperation(
        deleteCorsConfigurationOperation(),
      ),
      /** Deletes a Deployment. Success means AWS accepted the request. */
      deleteDeployment: bindOperation(deleteDeploymentOperation()),
      /** Deletes a domain name. Success means AWS accepted the request. */
      deleteDomainName: bindOperation(deleteDomainNameOperation()),
      /** Deletes an Integration. Success means AWS accepted the request. */
      deleteIntegration: bindOperation(deleteIntegrationOperation()),
      /** Deletes an IntegrationResponses. Success means AWS accepted the request. */
      deleteIntegrationResponse: bindOperation(
        deleteIntegrationResponseOperation(),
      ),
      /** Deletes a Model. Success means AWS accepted the request. */
      deleteModel: bindOperation(deleteModelOperation()),
      /** Deletes a portal. Success means AWS accepted the request. */
      deletePortal: bindOperation(deletePortalOperation()),
      /** Deletes a portal product. Success means AWS accepted the request. */
      deletePortalProduct: bindOperation(deletePortalProductOperation()),
      /** Deletes the sharing policy for a portal product. Success means AWS accepted the request. */
      deletePortalProductSharingPolicy: bindOperation(
        deletePortalProductSharingPolicyOperation(),
      ),
      /** Deletes a product page of a portal product. Success means AWS accepted the request. */
      deleteProductPage: bindOperation(deleteProductPageOperation()),
      /** Deletes a product REST endpoint page. Success means AWS accepted the request. */
      deleteProductRestEndpointPage: bindOperation(
        deleteProductRestEndpointPageOperation(),
      ),
      /** Deletes a Route. Success means AWS accepted the request. */
      deleteRoute: bindOperation(deleteRouteOperation()),
      /** Deletes a route request parameter. Supported only for WebSocket APIs. Success means AWS accepted the request. */
      deleteRouteRequestParameter: bindOperation(
        deleteRouteRequestParameterOperation(),
      ),
      /** Deletes a RouteResponse. Success means AWS accepted the request. */
      deleteRouteResponse: bindOperation(deleteRouteResponseOperation()),
      /** Deletes the RouteSettings for a stage. Success means AWS accepted the request. */
      deleteRouteSettings: bindOperation(deleteRouteSettingsOperation()),
      /** Deletes a routing rule. Success means AWS accepted the request. */
      deleteRoutingRule: bindOperation(deleteRoutingRuleOperation()),
      /** Deletes a Stage. Success means AWS accepted the request. */
      deleteStage: bindOperation(deleteStageOperation()),
      /** Deletes a VPC link. Success means AWS accepted the request. */
      deleteVpcLink: bindOperation(deleteVpcLinkOperation()),
      /** Deletes the publication of a portal portal. Success means AWS accepted the request. */
      disablePortal: bindOperation(disablePortalOperation()),
      /** The exportApi function calls AWS ExportApi. */
      exportApi: bindOperation(exportApiOperation()),
      /** Gets an Api resource. */
      getApi: bindOperation(getApiOperation()),
      /** Gets an API mapping. */
      getApiMapping: bindOperation(getApiMappingOperation()),
      /** Gets API mappings. */
      getApiMappings: bindOperation(getApiMappingsOperation()),
      /** Gets a collection of Api resources. */
      getApis: bindOperation(getApisOperation()),
      /** Gets an Authorizer. */
      getAuthorizer: bindOperation(getAuthorizerOperation()),
      /** Gets the Authorizers for an API. */
      getAuthorizers: bindOperation(getAuthorizersOperation()),
      /** Gets a Deployment. */
      getDeployment: bindOperation(getDeploymentOperation()),
      /** Gets the Deployments for an API. */
      getDeployments: bindOperation(getDeploymentsOperation()),
      /** Gets a domain name. */
      getDomainName: bindOperation(getDomainNameOperation()),
      /** Gets the domain names for an AWS account. */
      getDomainNames: bindOperation(getDomainNamesOperation()),
      /** Gets an Integration. */
      getIntegration: bindOperation(getIntegrationOperation()),
      /** Gets an IntegrationResponses. */
      getIntegrationResponse: bindOperation(getIntegrationResponseOperation()),
      /** Gets the IntegrationResponses for an Integration. */
      getIntegrationResponses: bindOperation(
        getIntegrationResponsesOperation(),
      ),
      /** Gets the Integrations for an API. */
      getIntegrations: bindOperation(getIntegrationsOperation()),
      /** Gets a Model. */
      getModel: bindOperation(getModelOperation()),
      /** Gets a model template. */
      getModelTemplate: bindOperation(getModelTemplateOperation()),
      /** Gets the Models for an API. */
      getModels: bindOperation(getModelsOperation()),
      /** Gets a portal. */
      getPortal: bindOperation(getPortalOperation()),
      /** Gets a portal product. */
      getPortalProduct: bindOperation(getPortalProductOperation()),
      /** Gets the sharing policy for a portal product. */
      getPortalProductSharingPolicy: bindOperation(
        getPortalProductSharingPolicyOperation(),
      ),
      /** Gets a product page of a portal product. */
      getProductPage: bindOperation(getProductPageOperation()),
      /** Gets a product REST endpoint page. */
      getProductRestEndpointPage: bindOperation(
        getProductRestEndpointPageOperation(),
      ),
      /** Gets a Route. */
      getRoute: bindOperation(getRouteOperation()),
      /** Gets a RouteResponse. */
      getRouteResponse: bindOperation(getRouteResponseOperation()),
      /** Gets the RouteResponses for a Route. */
      getRouteResponses: bindOperation(getRouteResponsesOperation()),
      /** Gets the Routes for an API. */
      getRoutes: bindOperation(getRoutesOperation()),
      /** Gets a routing rule. */
      getRoutingRule: bindOperation(getRoutingRuleOperation()),
      /** Gets a Stage. */
      getStage: bindOperation(getStageOperation()),
      /** Gets the Stages for an API. */
      getStages: bindOperation(getStagesOperation()),
      /** Gets a collection of Tag resources. */
      getTags: bindOperation(getTagsOperation()),
      /** Gets a VPC link. */
      getVpcLink: bindOperation(getVpcLinkOperation()),
      /** Gets a collection of VPC links. */
      getVpcLinks: bindOperation(getVpcLinksOperation()),
      /** Imports an API. */
      importApi: bindOperation(importApiOperation()),
      /** Lists portal products. */
      listPortalProducts: bindOperation(listPortalProductsOperation()),
      /** Lists portals. */
      listPortals: bindOperation(listPortalsOperation()),
      /** Lists the product pages for a portal product. */
      listProductPages: bindOperation(listProductPagesOperation()),
      /** Lists the product REST endpoint pages of a portal product. */
      listProductRestEndpointPages: bindOperation(
        listProductRestEndpointPagesOperation(),
      ),
      /** Lists routing rules. This call returns one page. Use listRoutingRulesPages to read subsequent pages. */
      listRoutingRules: bindOperation(listRoutingRulesOperationDefinition),
      /** Creates a portal preview. Success means AWS accepted the request. */
      previewPortal: bindOperation(previewPortalOperation()),
      /** Publishes a portal. Success means AWS accepted the request. */
      publishPortal: bindOperation(publishPortalOperation()),
      /** Updates the sharing policy for a portal product. Success means AWS accepted the request. */
      putPortalProductSharingPolicy: bindOperation(
        putPortalProductSharingPolicyOperation(),
      ),
      /** Updates a routing rule. */
      putRoutingRule: bindOperation(putRoutingRuleOperation()),
      /** Puts an Api resource. */
      reimportApi: bindOperation(reimportApiOperation()),
      /** Resets all authorizer cache entries on a stage. Supported only for HTTP APIs. Success means AWS accepted the request. */
      resetAuthorizersCache: bindOperation(resetAuthorizersCacheOperation()),
      /** Creates a new Tag resource to represent a tag. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Deletes a Tag. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an Api resource. */
      updateApi: bindOperation(updateApiOperation()),
      /** The API mapping. */
      updateApiMapping: bindOperation(updateApiMappingOperation()),
      /** Updates an Authorizer. */
      updateAuthorizer: bindOperation(updateAuthorizerOperation()),
      /** Updates a Deployment. */
      updateDeployment: bindOperation(updateDeploymentOperation()),
      /** Updates a domain name. */
      updateDomainName: bindOperation(updateDomainNameOperation()),
      /** Updates an Integration. */
      updateIntegration: bindOperation(updateIntegrationOperation()),
      /** Updates an IntegrationResponses. */
      updateIntegrationResponse: bindOperation(
        updateIntegrationResponseOperation(),
      ),
      /** Updates a Model. */
      updateModel: bindOperation(updateModelOperation()),
      /** Updates a portal. */
      updatePortal: bindOperation(updatePortalOperation()),
      /** Updates the portal product. */
      updatePortalProduct: bindOperation(updatePortalProductOperation()),
      /** Updates a product page of a portal product. */
      updateProductPage: bindOperation(updateProductPageOperation()),
      /** Updates a product REST endpoint page. */
      updateProductRestEndpointPage: bindOperation(
        updateProductRestEndpointPageOperation(),
      ),
      /** Updates a Route. */
      updateRoute: bindOperation(updateRouteOperation()),
      /** Updates a RouteResponse. */
      updateRouteResponse: bindOperation(updateRouteResponseOperation()),
      /** Updates a Stage. */
      updateStage: bindOperation(updateStageOperation()),
      /** Updates a VPC link. */
      updateVpcLink: bindOperation(updateVpcLinkOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRoutingRulesPages: bindOperationPages(
        listRoutingRulesOperationDefinition,
      ),
    };
  },
);
