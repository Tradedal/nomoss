import { AwsClient } from "@nomoss/aws";
import { awsHttpBlobBody } from "@nomoss/aws/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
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

const apiGatewayV2Errors = {
  BadRequestException: {
    name: "BadRequestException",
    retryable: null,
    schema: Schemas.BadRequestException,
  },
  ConflictException: {
    name: "ConflictException",
    retryable: null,
    schema: Schemas.ConflictException,
  },
  NotFoundException: {
    name: "NotFoundException",
    retryable: null,
    schema: Schemas.NotFoundException,
  },
  TooManyRequestsException: {
    name: "TooManyRequestsException",
    retryable: null,
    schema: Schemas.TooManyRequestsException,
  },
  AccessDeniedException: {
    name: "AccessDeniedException",
    retryable: null,
    schema: Schemas.AccessDeniedException,
  },
};

const createApiOperation = {
  name: "CreateApi",
  method: "POST",
  path: "/v2/apis",
  rest: {
    status: 201,
  },
  requestFields: {
    payload: Schemas.CreateApiRequest.mapFields(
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
  input: Schemas.CreateApiRequest,
  output: Schemas.CreateApiResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const createApiMappingOperation = {
  name: "CreateApiMapping",
  method: "POST",
  path: "/v2/domainnames/:DomainName/apimappings",
  rest: {
    status: 201,
  },
  requestFields: {
    params: Schemas.CreateApiMappingRequest.mapFields(
      Fx.Struct.pick(["DomainName"]),
    ),
    payload: Schemas.CreateApiMappingRequest.mapFields(
      Fx.Struct.pick(["stage", "apiMappingKey", "apiId"]),
    ),
  },
  input: Schemas.CreateApiMappingRequest,
  output: Schemas.CreateApiMappingResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const createAuthorizerOperation = {
  name: "CreateAuthorizer",
  method: "POST",
  path: "/v2/apis/:ApiId/authorizers",
  rest: {
    status: 201,
  },
  requestFields: {
    params: Schemas.CreateAuthorizerRequest.mapFields(
      Fx.Struct.pick(["ApiId"]),
    ),
    payload: Schemas.CreateAuthorizerRequest.mapFields(
      Fx.Struct.pick([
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
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const createDeploymentOperation = {
  name: "CreateDeployment",
  method: "POST",
  path: "/v2/apis/:ApiId/deployments",
  rest: {
    status: 201,
  },
  requestFields: {
    params: Schemas.CreateDeploymentRequest.mapFields(
      Fx.Struct.pick(["ApiId"]),
    ),
    payload: Schemas.CreateDeploymentRequest.mapFields(
      Fx.Struct.pick(["description", "stageName"]),
    ),
  },
  input: Schemas.CreateDeploymentRequest,
  output: Schemas.CreateDeploymentResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const createDomainNameOperation = {
  name: "CreateDomainName",
  method: "POST",
  path: "/v2/domainnames",
  rest: {
    status: 201,
  },
  requestFields: {
    payload: Schemas.CreateDomainNameRequest.mapFields(
      Fx.Struct.pick([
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
    apiGatewayV2Errors.AccessDeniedException,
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
  rest: {
    status: 201,
  },
  requestFields: {
    params: Schemas.CreateIntegrationRequest.mapFields(
      Fx.Struct.pick(["ApiId"]),
    ),
    payload: Schemas.CreateIntegrationRequest.mapFields(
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
  input: Schemas.CreateIntegrationRequest,
  output: Schemas.CreateIntegrationResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const createIntegrationResponseOperation = {
  name: "CreateIntegrationResponse",
  method: "POST",
  path: "/v2/apis/:ApiId/integrations/:IntegrationId/integrationresponses",
  rest: {
    status: 201,
  },
  requestFields: {
    params: Schemas.CreateIntegrationResponseRequest.mapFields(
      Fx.Struct.pick(["IntegrationId", "ApiId"]),
    ),
    payload: Schemas.CreateIntegrationResponseRequest.mapFields(
      Fx.Struct.pick([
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
  rest: {
    status: 201,
  },
  requestFields: {
    params: Schemas.CreateModelRequest.mapFields(Fx.Struct.pick(["ApiId"])),
    payload: Schemas.CreateModelRequest.mapFields(
      Fx.Struct.pick(["description", "contentType", "schema", "name"]),
    ),
  },
  input: Schemas.CreateModelRequest,
  output: Schemas.CreateModelResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const createPortalOperation = {
  name: "CreatePortal",
  method: "POST",
  path: "/v2/portals",
  rest: {
    status: 201,
  },
  requestFields: {
    payload: Schemas.CreatePortalRequest.mapFields(
      Fx.Struct.pick([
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
    apiGatewayV2Errors.AccessDeniedException,
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const createPortalProductOperation = {
  name: "CreatePortalProduct",
  method: "POST",
  path: "/v2/portalproducts",
  rest: {
    status: 201,
  },
  requestFields: {
    payload: Schemas.CreatePortalProductRequest.mapFields(
      Fx.Struct.pick(["description", "displayName", "tags"]),
    ),
  },
  input: Schemas.CreatePortalProductRequest,
  output: Schemas.CreatePortalProductResponseContent,
  errors: [
    apiGatewayV2Errors.AccessDeniedException,
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const createProductPageOperation = {
  name: "CreateProductPage",
  method: "POST",
  path: "/v2/portalproducts/:PortalProductId/productpages",
  rest: {
    status: 201,
  },
  requestFields: {
    params: Schemas.CreateProductPageRequest.mapFields(
      Fx.Struct.pick(["PortalProductId"]),
    ),
    payload: Schemas.CreateProductPageRequest.mapFields(
      Fx.Struct.pick(["displayContent"]),
    ),
  },
  input: Schemas.CreateProductPageRequest,
  output: Schemas.CreateProductPageResponseContent,
  errors: [
    apiGatewayV2Errors.AccessDeniedException,
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const createProductRestEndpointPageOperation = {
  name: "CreateProductRestEndpointPage",
  method: "POST",
  path: "/v2/portalproducts/:PortalProductId/productrestendpointpages",
  rest: {
    status: 201,
  },
  requestFields: {
    params: Schemas.CreateProductRestEndpointPageRequest.mapFields(
      Fx.Struct.pick(["PortalProductId"]),
    ),
    payload: Schemas.CreateProductRestEndpointPageRequest.mapFields(
      Fx.Struct.pick([
        "restEndpointIdentifier",
        "tryItState",
        "displayContent",
      ]),
    ),
  },
  input: Schemas.CreateProductRestEndpointPageRequest,
  output: Schemas.CreateProductRestEndpointPageResponseContent,
  errors: [
    apiGatewayV2Errors.AccessDeniedException,
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const createRouteOperation = {
  name: "CreateRoute",
  method: "POST",
  path: "/v2/apis/:ApiId/routes",
  rest: {
    status: 201,
  },
  requestFields: {
    params: Schemas.CreateRouteRequest.mapFields(Fx.Struct.pick(["ApiId"])),
    payload: Schemas.CreateRouteRequest.mapFields(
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
  input: Schemas.CreateRouteRequest,
  output: Schemas.CreateRouteResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const createRouteResponseOperation = {
  name: "CreateRouteResponse",
  method: "POST",
  path: "/v2/apis/:ApiId/routes/:RouteId/routeresponses",
  rest: {
    status: 201,
  },
  requestFields: {
    params: Schemas.CreateRouteResponseRequest.mapFields(
      Fx.Struct.pick(["RouteId", "ApiId"]),
    ),
    payload: Schemas.CreateRouteResponseRequest.mapFields(
      Fx.Struct.pick([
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
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const createRoutingRuleOperation = {
  name: "CreateRoutingRule",
  method: "POST",
  path: "/v2/domainnames/:DomainName/routingrules",
  rest: {
    status: 201,
  },
  requestFields: {
    params: Schemas.CreateRoutingRuleRequest.mapFields(
      Fx.Struct.pick(["DomainName"]),
    ),
    query: Schemas.CreateRoutingRuleRequest.mapFields(
      Fx.Struct.pick(["DomainNameId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        DomainNameId: "domainNameId",
      }),
    ),
    payload: Schemas.CreateRoutingRuleRequest.mapFields(
      Fx.Struct.pick(["actions", "priority", "conditions"]),
    ),
  },
  input: Schemas.CreateRoutingRuleRequest,
  output: Schemas.CreateRoutingRuleResponseContent,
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
  rest: {
    status: 201,
  },
  requestFields: {
    params: Schemas.CreateStageRequest.mapFields(Fx.Struct.pick(["ApiId"])),
    payload: Schemas.CreateStageRequest.mapFields(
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
  input: Schemas.CreateStageRequest,
  output: Schemas.CreateStageResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const createVpcLinkOperation = {
  name: "CreateVpcLink",
  method: "POST",
  path: "/v2/vpclinks",
  rest: {
    status: 201,
  },
  requestFields: {
    payload: Schemas.CreateVpcLinkRequest.mapFields(
      Fx.Struct.pick(["securityGroupIds", "subnetIds", "tags", "name"]),
    ),
  },
  input: Schemas.CreateVpcLinkRequest,
  output: Schemas.CreateVpcLinkResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deleteAccessLogSettingsOperation = {
  name: "DeleteAccessLogSettings",
  method: "DELETE",
  path: "/v2/apis/:ApiId/stages/:StageName/accesslogsettings",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeleteAccessLogSettingsRequest.mapFields(
      Fx.Struct.pick(["StageName", "ApiId"]),
    ),
  },
  input: Schemas.DeleteAccessLogSettingsRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deleteApiOperation = {
  name: "DeleteApi",
  method: "DELETE",
  path: "/v2/apis/:ApiId",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeleteApiRequest.mapFields(Fx.Struct.pick(["ApiId"])),
  },
  input: Schemas.DeleteApiRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deleteApiMappingOperation = {
  name: "DeleteApiMapping",
  method: "DELETE",
  path: "/v2/domainnames/:DomainName/apimappings/:ApiMappingId",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeleteApiMappingRequest.mapFields(
      Fx.Struct.pick(["DomainName", "ApiMappingId"]),
    ),
  },
  input: Schemas.DeleteApiMappingRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deleteAuthorizerOperation = {
  name: "DeleteAuthorizer",
  method: "DELETE",
  path: "/v2/apis/:ApiId/authorizers/:AuthorizerId",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeleteAuthorizerRequest.mapFields(
      Fx.Struct.pick(["AuthorizerId", "ApiId"]),
    ),
  },
  input: Schemas.DeleteAuthorizerRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deleteCorsConfigurationOperation = {
  name: "DeleteCorsConfiguration",
  method: "DELETE",
  path: "/v2/apis/:ApiId/cors",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeleteCorsConfigurationRequest.mapFields(
      Fx.Struct.pick(["ApiId"]),
    ),
  },
  input: Schemas.DeleteCorsConfigurationRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deleteDeploymentOperation = {
  name: "DeleteDeployment",
  method: "DELETE",
  path: "/v2/apis/:ApiId/deployments/:DeploymentId",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeleteDeploymentRequest.mapFields(
      Fx.Struct.pick(["DeploymentId", "ApiId"]),
    ),
  },
  input: Schemas.DeleteDeploymentRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deleteDomainNameOperation = {
  name: "DeleteDomainName",
  method: "DELETE",
  path: "/v2/domainnames/:DomainName",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeleteDomainNameRequest.mapFields(
      Fx.Struct.pick(["DomainName"]),
    ),
  },
  input: Schemas.DeleteDomainNameRequest,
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
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeleteIntegrationRequest.mapFields(
      Fx.Struct.pick(["IntegrationId", "ApiId"]),
    ),
  },
  input: Schemas.DeleteIntegrationRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deleteIntegrationResponseOperation = {
  name: "DeleteIntegrationResponse",
  method: "DELETE",
  path: "/v2/apis/:ApiId/integrations/:IntegrationId/integrationresponses/:IntegrationResponseId",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeleteIntegrationResponseRequest.mapFields(
      Fx.Struct.pick(["IntegrationResponseId", "IntegrationId", "ApiId"]),
    ),
  },
  input: Schemas.DeleteIntegrationResponseRequest,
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
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeleteModelRequest.mapFields(
      Fx.Struct.pick(["ApiId", "ModelId"]),
    ),
  },
  input: Schemas.DeleteModelRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deletePortalOperation = {
  name: "DeletePortal",
  method: "DELETE",
  path: "/v2/portals/:PortalId",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeletePortalRequest.mapFields(Fx.Struct.pick(["PortalId"])),
  },
  input: Schemas.DeletePortalRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.AccessDeniedException,
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deletePortalProductOperation = {
  name: "DeletePortalProduct",
  method: "DELETE",
  path: "/v2/portalproducts/:PortalProductId",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeletePortalProductRequest.mapFields(
      Fx.Struct.pick(["PortalProductId"]),
    ),
  },
  input: Schemas.DeletePortalProductRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.AccessDeniedException,
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deletePortalProductSharingPolicyOperation = {
  name: "DeletePortalProductSharingPolicy",
  method: "DELETE",
  path: "/v2/portalproducts/:PortalProductId/sharingpolicy",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeletePortalProductSharingPolicyRequest.mapFields(
      Fx.Struct.pick(["PortalProductId"]),
    ),
  },
  input: Schemas.DeletePortalProductSharingPolicyRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.AccessDeniedException,
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deleteProductPageOperation = {
  name: "DeleteProductPage",
  method: "DELETE",
  path: "/v2/portalproducts/:PortalProductId/productpages/:ProductPageId",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeleteProductPageRequest.mapFields(
      Fx.Struct.pick(["PortalProductId", "ProductPageId"]),
    ),
  },
  input: Schemas.DeleteProductPageRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.AccessDeniedException,
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deleteProductRestEndpointPageOperation = {
  name: "DeleteProductRestEndpointPage",
  method: "DELETE",
  path: "/v2/portalproducts/:PortalProductId/productrestendpointpages/:ProductRestEndpointPageId",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeleteProductRestEndpointPageRequest.mapFields(
      Fx.Struct.pick(["PortalProductId", "ProductRestEndpointPageId"]),
    ),
  },
  input: Schemas.DeleteProductRestEndpointPageRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.AccessDeniedException,
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deleteRouteOperation = {
  name: "DeleteRoute",
  method: "DELETE",
  path: "/v2/apis/:ApiId/routes/:RouteId",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeleteRouteRequest.mapFields(
      Fx.Struct.pick(["RouteId", "ApiId"]),
    ),
  },
  input: Schemas.DeleteRouteRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deleteRouteRequestParameterOperation = {
  name: "DeleteRouteRequestParameter",
  method: "DELETE",
  path: "/v2/apis/:ApiId/routes/:RouteId/requestparameters/:RequestParameterKey",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeleteRouteRequestParameterRequest.mapFields(
      Fx.Struct.pick(["RequestParameterKey", "RouteId", "ApiId"]),
    ),
  },
  input: Schemas.DeleteRouteRequestParameterRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deleteRouteResponseOperation = {
  name: "DeleteRouteResponse",
  method: "DELETE",
  path: "/v2/apis/:ApiId/routes/:RouteId/routeresponses/:RouteResponseId",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeleteRouteResponseRequest.mapFields(
      Fx.Struct.pick(["RouteResponseId", "RouteId", "ApiId"]),
    ),
  },
  input: Schemas.DeleteRouteResponseRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deleteRouteSettingsOperation = {
  name: "DeleteRouteSettings",
  method: "DELETE",
  path: "/v2/apis/:ApiId/stages/:StageName/routesettings/:RouteKey",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeleteRouteSettingsRequest.mapFields(
      Fx.Struct.pick(["StageName", "RouteKey", "ApiId"]),
    ),
  },
  input: Schemas.DeleteRouteSettingsRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deleteRoutingRuleOperation = {
  name: "DeleteRoutingRule",
  method: "DELETE",
  path: "/v2/domainnames/:DomainName/routingrules/:RoutingRuleId",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeleteRoutingRuleRequest.mapFields(
      Fx.Struct.pick(["DomainName", "RoutingRuleId"]),
    ),
    query: Schemas.DeleteRoutingRuleRequest.mapFields(
      Fx.Struct.pick(["DomainNameId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        DomainNameId: "domainNameId",
      }),
    ),
  },
  input: Schemas.DeleteRoutingRuleRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deleteStageOperation = {
  name: "DeleteStage",
  method: "DELETE",
  path: "/v2/apis/:ApiId/stages/:StageName",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DeleteStageRequest.mapFields(
      Fx.Struct.pick(["StageName", "ApiId"]),
    ),
  },
  input: Schemas.DeleteStageRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const deleteVpcLinkOperation = {
  name: "DeleteVpcLink",
  method: "DELETE",
  path: "/v2/vpclinks/:VpcLinkId",
  rest: {
    status: 202,
  },
  requestFields: {
    params: Schemas.DeleteVpcLinkRequest.mapFields(
      Fx.Struct.pick(["VpcLinkId"]),
    ),
  },
  input: Schemas.DeleteVpcLinkRequest,
  output: HttpApiSchema.Empty(202),
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const disablePortalOperation = {
  name: "DisablePortal",
  method: "DELETE",
  path: "/v2/portals/:PortalId/publish",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.DisablePortalRequest.mapFields(
      Fx.Struct.pick(["PortalId"]),
    ),
  },
  input: Schemas.DisablePortalRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.AccessDeniedException,
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const exportApiOperation = {
  name: "ExportApi",
  method: "GET",
  path: "/v2/apis/:ApiId/exports/:Specification",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.ExportApiRequest.mapFields(
      Fx.Struct.pick(["Specification", "ApiId"]),
    ),
    query: Schemas.ExportApiRequest.mapFields(
      Fx.Struct.pick([
        "StageName",
        "IncludeExtensions",
        "ExportVersion",
        "OutputType",
      ]),
    ).pipe(
      Fx.Schema.encodeKeys({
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
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {}),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["body"]),
          headers: Fx.Struct.renameKeys(value, {}),
        }),
      },
    ),
  ),
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getApiOperation = {
  name: "GetApi",
  method: "GET",
  path: "/v2/apis/:ApiId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetApiRequest.mapFields(Fx.Struct.pick(["ApiId"])),
  },
  input: Schemas.GetApiRequest,
  output: Schemas.GetApiResponseContent,
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getApiMappingOperation = {
  name: "GetApiMapping",
  method: "GET",
  path: "/v2/domainnames/:DomainName/apimappings/:ApiMappingId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetApiMappingRequest.mapFields(
      Fx.Struct.pick(["DomainName", "ApiMappingId"]),
    ),
  },
  input: Schemas.GetApiMappingRequest,
  output: Schemas.GetApiMappingResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getApiMappingsOperation = {
  name: "GetApiMappings",
  method: "GET",
  path: "/v2/domainnames/:DomainName/apimappings",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetApiMappingsRequest.mapFields(
      Fx.Struct.pick(["DomainName"]),
    ),
    query: Schemas.GetApiMappingsRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
  },
  input: Schemas.GetApiMappingsRequest,
  output: Schemas.GetApiMappingsResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getApisOperation = {
  name: "GetApis",
  method: "GET",
  path: "/v2/apis",
  rest: {
    status: 200,
  },
  requestFields: {
    query: Schemas.GetApisRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
  },
  input: Schemas.GetApisRequest,
  output: Schemas.GetApisResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getAuthorizerOperation = {
  name: "GetAuthorizer",
  method: "GET",
  path: "/v2/apis/:ApiId/authorizers/:AuthorizerId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetAuthorizerRequest.mapFields(
      Fx.Struct.pick(["AuthorizerId", "ApiId"]),
    ),
  },
  input: Schemas.GetAuthorizerRequest,
  output: Schemas.GetAuthorizerResponseContent,
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getAuthorizersOperation = {
  name: "GetAuthorizers",
  method: "GET",
  path: "/v2/apis/:ApiId/authorizers",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetAuthorizersRequest.mapFields(Fx.Struct.pick(["ApiId"])),
    query: Schemas.GetAuthorizersRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
  },
  input: Schemas.GetAuthorizersRequest,
  output: Schemas.GetAuthorizersResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getDeploymentOperation = {
  name: "GetDeployment",
  method: "GET",
  path: "/v2/apis/:ApiId/deployments/:DeploymentId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetDeploymentRequest.mapFields(
      Fx.Struct.pick(["DeploymentId", "ApiId"]),
    ),
  },
  input: Schemas.GetDeploymentRequest,
  output: Schemas.GetDeploymentResponseContent,
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getDeploymentsOperation = {
  name: "GetDeployments",
  method: "GET",
  path: "/v2/apis/:ApiId/deployments",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetDeploymentsRequest.mapFields(Fx.Struct.pick(["ApiId"])),
    query: Schemas.GetDeploymentsRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
  },
  input: Schemas.GetDeploymentsRequest,
  output: Schemas.GetDeploymentsResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getDomainNameOperation = {
  name: "GetDomainName",
  method: "GET",
  path: "/v2/domainnames/:DomainName",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetDomainNameRequest.mapFields(
      Fx.Struct.pick(["DomainName"]),
    ),
  },
  input: Schemas.GetDomainNameRequest,
  output: Schemas.GetDomainNameResponseContent,
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getDomainNamesOperation = {
  name: "GetDomainNames",
  method: "GET",
  path: "/v2/domainnames",
  rest: {
    status: 200,
  },
  requestFields: {
    query: Schemas.GetDomainNamesRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
  },
  input: Schemas.GetDomainNamesRequest,
  output: Schemas.GetDomainNamesResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getIntegrationOperation = {
  name: "GetIntegration",
  method: "GET",
  path: "/v2/apis/:ApiId/integrations/:IntegrationId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetIntegrationRequest.mapFields(
      Fx.Struct.pick(["IntegrationId", "ApiId"]),
    ),
  },
  input: Schemas.GetIntegrationRequest,
  output: Schemas.GetIntegrationResponseContent,
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getIntegrationResponseOperation = {
  name: "GetIntegrationResponse",
  method: "GET",
  path: "/v2/apis/:ApiId/integrations/:IntegrationId/integrationresponses/:IntegrationResponseId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetIntegrationResponseRequest.mapFields(
      Fx.Struct.pick(["IntegrationResponseId", "IntegrationId", "ApiId"]),
    ),
  },
  input: Schemas.GetIntegrationResponseRequest,
  output: Schemas.GetIntegrationResponseResponseContent,
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getIntegrationResponsesOperation = {
  name: "GetIntegrationResponses",
  method: "GET",
  path: "/v2/apis/:ApiId/integrations/:IntegrationId/integrationresponses",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetIntegrationResponsesRequest.mapFields(
      Fx.Struct.pick(["IntegrationId", "ApiId"]),
    ),
    query: Schemas.GetIntegrationResponsesRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
  },
  input: Schemas.GetIntegrationResponsesRequest,
  output: Schemas.GetIntegrationResponsesResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getIntegrationsOperation = {
  name: "GetIntegrations",
  method: "GET",
  path: "/v2/apis/:ApiId/integrations",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetIntegrationsRequest.mapFields(Fx.Struct.pick(["ApiId"])),
    query: Schemas.GetIntegrationsRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
  },
  input: Schemas.GetIntegrationsRequest,
  output: Schemas.GetIntegrationsResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getModelOperation = {
  name: "GetModel",
  method: "GET",
  path: "/v2/apis/:ApiId/models/:ModelId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetModelRequest.mapFields(
      Fx.Struct.pick(["ApiId", "ModelId"]),
    ),
  },
  input: Schemas.GetModelRequest,
  output: Schemas.GetModelResponseContent,
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getModelTemplateOperation = {
  name: "GetModelTemplate",
  method: "GET",
  path: "/v2/apis/:ApiId/models/:ModelId/template",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetModelTemplateRequest.mapFields(
      Fx.Struct.pick(["ApiId", "ModelId"]),
    ),
  },
  input: Schemas.GetModelTemplateRequest,
  output: Schemas.GetModelTemplateResponseContent,
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getModelsOperation = {
  name: "GetModels",
  method: "GET",
  path: "/v2/apis/:ApiId/models",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetModelsRequest.mapFields(Fx.Struct.pick(["ApiId"])),
    query: Schemas.GetModelsRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
  },
  input: Schemas.GetModelsRequest,
  output: Schemas.GetModelsResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getPortalOperation = {
  name: "GetPortal",
  method: "GET",
  path: "/v2/portals/:PortalId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetPortalRequest.mapFields(Fx.Struct.pick(["PortalId"])),
  },
  input: Schemas.GetPortalRequest,
  output: Schemas.GetPortalResponseContent,
  errors: [
    apiGatewayV2Errors.AccessDeniedException,
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getPortalProductOperation = {
  name: "GetPortalProduct",
  method: "GET",
  path: "/v2/portalproducts/:PortalProductId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetPortalProductRequest.mapFields(
      Fx.Struct.pick(["PortalProductId"]),
    ),
    query: Schemas.GetPortalProductRequest.mapFields(
      Fx.Struct.pick(["ResourceOwnerAccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ResourceOwnerAccountId: "resourceOwnerAccountId",
      }),
    ),
  },
  input: Schemas.GetPortalProductRequest,
  output: Schemas.GetPortalProductResponseContent,
  errors: [
    apiGatewayV2Errors.AccessDeniedException,
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getPortalProductSharingPolicyOperation = {
  name: "GetPortalProductSharingPolicy",
  method: "GET",
  path: "/v2/portalproducts/:PortalProductId/sharingpolicy",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetPortalProductSharingPolicyRequest.mapFields(
      Fx.Struct.pick(["PortalProductId"]),
    ),
  },
  input: Schemas.GetPortalProductSharingPolicyRequest,
  output: Schemas.GetPortalProductSharingPolicyResponseContent,
  errors: [
    apiGatewayV2Errors.AccessDeniedException,
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getProductPageOperation = {
  name: "GetProductPage",
  method: "GET",
  path: "/v2/portalproducts/:PortalProductId/productpages/:ProductPageId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetProductPageRequest.mapFields(
      Fx.Struct.pick(["PortalProductId", "ProductPageId"]),
    ),
    query: Schemas.GetProductPageRequest.mapFields(
      Fx.Struct.pick(["ResourceOwnerAccountId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ResourceOwnerAccountId: "resourceOwnerAccountId",
      }),
    ),
  },
  input: Schemas.GetProductPageRequest,
  output: Schemas.GetProductPageResponseContent,
  errors: [
    apiGatewayV2Errors.AccessDeniedException,
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getProductRestEndpointPageOperation = {
  name: "GetProductRestEndpointPage",
  method: "GET",
  path: "/v2/portalproducts/:PortalProductId/productrestendpointpages/:ProductRestEndpointPageId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetProductRestEndpointPageRequest.mapFields(
      Fx.Struct.pick(["PortalProductId", "ProductRestEndpointPageId"]),
    ),
    query: Schemas.GetProductRestEndpointPageRequest.mapFields(
      Fx.Struct.pick(["ResourceOwnerAccountId", "IncludeRawDisplayContent"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        ResourceOwnerAccountId: "resourceOwnerAccountId",
        IncludeRawDisplayContent: "includeRawDisplayContent",
      }),
    ),
  },
  input: Schemas.GetProductRestEndpointPageRequest,
  output: Schemas.GetProductRestEndpointPageResponseContent,
  errors: [
    apiGatewayV2Errors.AccessDeniedException,
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getRouteOperation = {
  name: "GetRoute",
  method: "GET",
  path: "/v2/apis/:ApiId/routes/:RouteId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetRouteRequest.mapFields(
      Fx.Struct.pick(["RouteId", "ApiId"]),
    ),
  },
  input: Schemas.GetRouteRequest,
  output: Schemas.GetRouteResponseContent,
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getRouteResponseOperation = {
  name: "GetRouteResponse",
  method: "GET",
  path: "/v2/apis/:ApiId/routes/:RouteId/routeresponses/:RouteResponseId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetRouteResponseRequest.mapFields(
      Fx.Struct.pick(["RouteResponseId", "RouteId", "ApiId"]),
    ),
  },
  input: Schemas.GetRouteResponseRequest,
  output: Schemas.GetRouteResponseResponseContent,
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getRouteResponsesOperation = {
  name: "GetRouteResponses",
  method: "GET",
  path: "/v2/apis/:ApiId/routes/:RouteId/routeresponses",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetRouteResponsesRequest.mapFields(
      Fx.Struct.pick(["RouteId", "ApiId"]),
    ),
    query: Schemas.GetRouteResponsesRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
  },
  input: Schemas.GetRouteResponsesRequest,
  output: Schemas.GetRouteResponsesResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getRoutesOperation = {
  name: "GetRoutes",
  method: "GET",
  path: "/v2/apis/:ApiId/routes",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetRoutesRequest.mapFields(Fx.Struct.pick(["ApiId"])),
    query: Schemas.GetRoutesRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
  },
  input: Schemas.GetRoutesRequest,
  output: Schemas.GetRoutesResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getRoutingRuleOperation = {
  name: "GetRoutingRule",
  method: "GET",
  path: "/v2/domainnames/:DomainName/routingrules/:RoutingRuleId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetRoutingRuleRequest.mapFields(
      Fx.Struct.pick(["DomainName", "RoutingRuleId"]),
    ),
    query: Schemas.GetRoutingRuleRequest.mapFields(
      Fx.Struct.pick(["DomainNameId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        DomainNameId: "domainNameId",
      }),
    ),
  },
  input: Schemas.GetRoutingRuleRequest,
  output: Schemas.GetRoutingRuleResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getStageOperation = {
  name: "GetStage",
  method: "GET",
  path: "/v2/apis/:ApiId/stages/:StageName",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetStageRequest.mapFields(
      Fx.Struct.pick(["StageName", "ApiId"]),
    ),
  },
  input: Schemas.GetStageRequest,
  output: Schemas.GetStageResponseContent,
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getStagesOperation = {
  name: "GetStages",
  method: "GET",
  path: "/v2/apis/:ApiId/stages",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetStagesRequest.mapFields(Fx.Struct.pick(["ApiId"])),
    query: Schemas.GetStagesRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
  },
  input: Schemas.GetStagesRequest,
  output: Schemas.GetStagesResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getTagsOperation = {
  name: "GetTags",
  method: "GET",
  path: "/v2/tags/:ResourceArn",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetTagsRequest.mapFields(Fx.Struct.pick(["ResourceArn"])),
  },
  input: Schemas.GetTagsRequest,
  output: Schemas.GetTagsResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getVpcLinkOperation = {
  name: "GetVpcLink",
  method: "GET",
  path: "/v2/vpclinks/:VpcLinkId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetVpcLinkRequest.mapFields(Fx.Struct.pick(["VpcLinkId"])),
  },
  input: Schemas.GetVpcLinkRequest,
  output: Schemas.GetVpcLinkResponseContent,
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const getVpcLinksOperation = {
  name: "GetVpcLinks",
  method: "GET",
  path: "/v2/vpclinks",
  rest: {
    status: 200,
  },
  requestFields: {
    query: Schemas.GetVpcLinksRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
  },
  input: Schemas.GetVpcLinksRequest,
  output: Schemas.GetVpcLinksResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const importApiOperation = {
  name: "ImportApi",
  method: "PUT",
  path: "/v2/apis",
  rest: {
    status: 201,
  },
  requestFields: {
    query: Schemas.ImportApiRequest.mapFields(
      Fx.Struct.pick(["FailOnWarnings", "Basepath"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        FailOnWarnings: "failOnWarnings",
        Basepath: "basepath",
      }),
    ),
    payload: Schemas.ImportApiRequest.mapFields(Fx.Struct.pick(["body"])),
  },
  input: Schemas.ImportApiRequest,
  output: Schemas.ImportApiResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const listPortalProductsOperation = {
  name: "ListPortalProducts",
  method: "GET",
  path: "/v2/portalproducts",
  rest: {
    status: 200,
  },
  requestFields: {
    query: Schemas.ListPortalProductsRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults", "ResourceOwner"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
        ResourceOwner: "resourceOwner",
      }),
    ),
  },
  input: Schemas.ListPortalProductsRequest,
  output: Schemas.ListPortalProductsResponseContent,
  errors: [
    apiGatewayV2Errors.AccessDeniedException,
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const listPortalsOperation = {
  name: "ListPortals",
  method: "GET",
  path: "/v2/portals",
  rest: {
    status: 200,
  },
  requestFields: {
    query: Schemas.ListPortalsRequest.mapFields(
      Fx.Struct.pick(["NextToken", "MaxResults"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
  },
  input: Schemas.ListPortalsRequest,
  output: Schemas.ListPortalsResponseContent,
  errors: [
    apiGatewayV2Errors.AccessDeniedException,
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const listProductPagesOperation = {
  name: "ListProductPages",
  method: "GET",
  path: "/v2/portalproducts/:PortalProductId/productpages",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.ListProductPagesRequest.mapFields(
      Fx.Struct.pick(["PortalProductId"]),
    ),
    query: Schemas.ListProductPagesRequest.mapFields(
      Fx.Struct.pick(["NextToken", "ResourceOwnerAccountId", "MaxResults"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
        ResourceOwnerAccountId: "resourceOwnerAccountId",
        MaxResults: "maxResults",
      }),
    ),
  },
  input: Schemas.ListProductPagesRequest,
  output: Schemas.ListProductPagesResponseContent,
  errors: [
    apiGatewayV2Errors.AccessDeniedException,
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const listProductRestEndpointPagesOperation = {
  name: "ListProductRestEndpointPages",
  method: "GET",
  path: "/v2/portalproducts/:PortalProductId/productrestendpointpages",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.ListProductRestEndpointPagesRequest.mapFields(
      Fx.Struct.pick(["PortalProductId"]),
    ),
    query: Schemas.ListProductRestEndpointPagesRequest.mapFields(
      Fx.Struct.pick(["NextToken", "ResourceOwnerAccountId", "MaxResults"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        NextToken: "nextToken",
        ResourceOwnerAccountId: "resourceOwnerAccountId",
        MaxResults: "maxResults",
      }),
    ),
  },
  input: Schemas.ListProductRestEndpointPagesRequest,
  output: Schemas.ListProductRestEndpointPagesResponseContent,
  errors: [
    apiGatewayV2Errors.AccessDeniedException,
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const listRoutingRulesOperation = {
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
      Fx.Struct.pick(["DomainName"]),
    ),
    query: Schemas.ListRoutingRulesRequest.mapFields(
      Fx.Struct.pick(["DomainNameId", "NextToken", "MaxResults"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        DomainNameId: "domainNameId",
        NextToken: "nextToken",
        MaxResults: "maxResults",
      }),
    ),
  },
  input: Schemas.ListRoutingRulesRequest,
  output: Schemas.ListRoutingRulesResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const previewPortalOperation = {
  name: "PreviewPortal",
  method: "POST",
  path: "/v2/portals/:PortalId/preview",
  rest: {
    status: 202,
  },
  requestFields: {
    params: Schemas.PreviewPortalRequest.mapFields(
      Fx.Struct.pick(["PortalId"]),
    ),
  },
  input: Schemas.PreviewPortalRequest,
  output: HttpApiSchema.Empty(202),
  errors: [
    apiGatewayV2Errors.AccessDeniedException,
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const publishPortalOperation = {
  name: "PublishPortal",
  method: "POST",
  path: "/v2/portals/:PortalId/publish",
  rest: {
    status: 202,
  },
  requestFields: {
    params: Schemas.PublishPortalRequest.mapFields(
      Fx.Struct.pick(["PortalId"]),
    ),
    payload: Schemas.PublishPortalRequest.mapFields(
      Fx.Struct.pick(["description"]),
    ),
  },
  input: Schemas.PublishPortalRequest,
  output: HttpApiSchema.Empty(202),
  errors: [
    apiGatewayV2Errors.AccessDeniedException,
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const putPortalProductSharingPolicyOperation = {
  name: "PutPortalProductSharingPolicy",
  method: "PUT",
  path: "/v2/portalproducts/:PortalProductId/sharingpolicy",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.PutPortalProductSharingPolicyRequest.mapFields(
      Fx.Struct.pick(["PortalProductId"]),
    ),
    payload: Schemas.PutPortalProductSharingPolicyRequest.mapFields(
      Fx.Struct.pick(["policyDocument"]),
    ),
  },
  input: Schemas.PutPortalProductSharingPolicyRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    apiGatewayV2Errors.AccessDeniedException,
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const putRoutingRuleOperation = {
  name: "PutRoutingRule",
  method: "PUT",
  path: "/v2/domainnames/:DomainName/routingrules/:RoutingRuleId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.PutRoutingRuleRequest.mapFields(
      Fx.Struct.pick(["DomainName", "RoutingRuleId"]),
    ),
    query: Schemas.PutRoutingRuleRequest.mapFields(
      Fx.Struct.pick(["DomainNameId"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        DomainNameId: "domainNameId",
      }),
    ),
    payload: Schemas.PutRoutingRuleRequest.mapFields(
      Fx.Struct.pick(["actions", "priority", "conditions"]),
    ),
  },
  input: Schemas.PutRoutingRuleRequest,
  output: Schemas.PutRoutingRuleResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const reimportApiOperation = {
  name: "ReimportApi",
  method: "PUT",
  path: "/v2/apis/:ApiId",
  rest: {
    status: 201,
  },
  requestFields: {
    params: Schemas.ReimportApiRequest.mapFields(Fx.Struct.pick(["ApiId"])),
    query: Schemas.ReimportApiRequest.mapFields(
      Fx.Struct.pick(["FailOnWarnings", "Basepath"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        FailOnWarnings: "failOnWarnings",
        Basepath: "basepath",
      }),
    ),
    payload: Schemas.ReimportApiRequest.mapFields(Fx.Struct.pick(["body"])),
  },
  input: Schemas.ReimportApiRequest,
  output: Schemas.ReimportApiResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const resetAuthorizersCacheOperation = {
  name: "ResetAuthorizersCache",
  method: "DELETE",
  path: "/v2/apis/:ApiId/stages/:StageName/cache/authorizers",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.ResetAuthorizersCacheRequest.mapFields(
      Fx.Struct.pick(["StageName", "ApiId"]),
    ),
  },
  input: Schemas.ResetAuthorizersCacheRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/v2/tags/:ResourceArn",
  rest: {
    status: 201,
  },
  requestFields: {
    params: Schemas.TagResourceRequest.mapFields(
      Fx.Struct.pick(["ResourceArn"]),
    ),
    payload: Schemas.TagResourceRequest.mapFields(Fx.Struct.pick(["tags"])),
  },
  input: Schemas.TagResourceRequest,
  output: HttpApiSchema.Empty(201),
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "DELETE",
  path: "/v2/tags/:ResourceArn",
  rest: {
    status: 204,
  },
  requestFields: {
    params: Schemas.UntagResourceRequest.mapFields(
      Fx.Struct.pick(["ResourceArn"]),
    ),
    query: Schemas.UntagResourceRequest.mapFields(
      Fx.Struct.pick(["TagKeys"]),
    ).pipe(
      Fx.Schema.encodeKeys({
        TagKeys: "tagKeys",
      }),
    ),
  },
  input: Schemas.UntagResourceRequest,
  output: HttpApiSchema.Empty(204),
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const updateApiOperation = {
  name: "UpdateApi",
  method: "PATCH",
  path: "/v2/apis/:ApiId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateApiRequest.mapFields(Fx.Struct.pick(["ApiId"])),
    payload: Schemas.UpdateApiRequest.mapFields(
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
  input: Schemas.UpdateApiRequest,
  output: Schemas.UpdateApiResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const updateApiMappingOperation = {
  name: "UpdateApiMapping",
  method: "PATCH",
  path: "/v2/domainnames/:DomainName/apimappings/:ApiMappingId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateApiMappingRequest.mapFields(
      Fx.Struct.pick(["DomainName", "ApiMappingId"]),
    ),
    payload: Schemas.UpdateApiMappingRequest.mapFields(
      Fx.Struct.pick(["stage", "apiMappingKey", "apiId"]),
    ),
  },
  input: Schemas.UpdateApiMappingRequest,
  output: Schemas.UpdateApiMappingResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const updateAuthorizerOperation = {
  name: "UpdateAuthorizer",
  method: "PATCH",
  path: "/v2/apis/:ApiId/authorizers/:AuthorizerId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateAuthorizerRequest.mapFields(
      Fx.Struct.pick(["AuthorizerId", "ApiId"]),
    ),
    payload: Schemas.UpdateAuthorizerRequest.mapFields(
      Fx.Struct.pick([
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
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const updateDeploymentOperation = {
  name: "UpdateDeployment",
  method: "PATCH",
  path: "/v2/apis/:ApiId/deployments/:DeploymentId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateDeploymentRequest.mapFields(
      Fx.Struct.pick(["DeploymentId", "ApiId"]),
    ),
    payload: Schemas.UpdateDeploymentRequest.mapFields(
      Fx.Struct.pick(["description"]),
    ),
  },
  input: Schemas.UpdateDeploymentRequest,
  output: Schemas.UpdateDeploymentResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const updateDomainNameOperation = {
  name: "UpdateDomainName",
  method: "PATCH",
  path: "/v2/domainnames/:DomainName",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateDomainNameRequest.mapFields(
      Fx.Struct.pick(["DomainName"]),
    ),
    payload: Schemas.UpdateDomainNameRequest.mapFields(
      Fx.Struct.pick([
        "mutualTlsAuthentication",
        "routingMode",
        "domainNameConfigurations",
      ]),
    ),
  },
  input: Schemas.UpdateDomainNameRequest,
  output: Schemas.UpdateDomainNameResponseContent,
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
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateIntegrationRequest.mapFields(
      Fx.Struct.pick(["IntegrationId", "ApiId"]),
    ),
    payload: Schemas.UpdateIntegrationRequest.mapFields(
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
  input: Schemas.UpdateIntegrationRequest,
  output: Schemas.UpdateIntegrationResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const updateIntegrationResponseOperation = {
  name: "UpdateIntegrationResponse",
  method: "PATCH",
  path: "/v2/apis/:ApiId/integrations/:IntegrationId/integrationresponses/:IntegrationResponseId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateIntegrationResponseRequest.mapFields(
      Fx.Struct.pick(["IntegrationResponseId", "IntegrationId", "ApiId"]),
    ),
    payload: Schemas.UpdateIntegrationResponseRequest.mapFields(
      Fx.Struct.pick([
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
  rest: {
    status: 201,
  },
  requestFields: {
    params: Schemas.UpdateModelRequest.mapFields(
      Fx.Struct.pick(["ApiId", "ModelId"]),
    ),
    payload: Schemas.UpdateModelRequest.mapFields(
      Fx.Struct.pick(["description", "contentType", "schema", "name"]),
    ),
  },
  input: Schemas.UpdateModelRequest,
  output: Schemas.UpdateModelResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const updatePortalOperation = {
  name: "UpdatePortal",
  method: "PATCH",
  path: "/v2/portals/:PortalId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdatePortalRequest.mapFields(Fx.Struct.pick(["PortalId"])),
    payload: Schemas.UpdatePortalRequest.mapFields(
      Fx.Struct.pick([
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
    apiGatewayV2Errors.AccessDeniedException,
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const updatePortalProductOperation = {
  name: "UpdatePortalProduct",
  method: "PATCH",
  path: "/v2/portalproducts/:PortalProductId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdatePortalProductRequest.mapFields(
      Fx.Struct.pick(["PortalProductId"]),
    ),
    payload: Schemas.UpdatePortalProductRequest.mapFields(
      Fx.Struct.pick(["description", "displayOrder", "displayName"]),
    ),
  },
  input: Schemas.UpdatePortalProductRequest,
  output: Schemas.UpdatePortalProductResponseContent,
  errors: [
    apiGatewayV2Errors.AccessDeniedException,
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const updateProductPageOperation = {
  name: "UpdateProductPage",
  method: "PATCH",
  path: "/v2/portalproducts/:PortalProductId/productpages/:ProductPageId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateProductPageRequest.mapFields(
      Fx.Struct.pick(["PortalProductId", "ProductPageId"]),
    ),
    payload: Schemas.UpdateProductPageRequest.mapFields(
      Fx.Struct.pick(["displayContent"]),
    ),
  },
  input: Schemas.UpdateProductPageRequest,
  output: Schemas.UpdateProductPageResponseContent,
  errors: [
    apiGatewayV2Errors.AccessDeniedException,
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const updateProductRestEndpointPageOperation = {
  name: "UpdateProductRestEndpointPage",
  method: "PATCH",
  path: "/v2/portalproducts/:PortalProductId/productrestendpointpages/:ProductRestEndpointPageId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateProductRestEndpointPageRequest.mapFields(
      Fx.Struct.pick(["PortalProductId", "ProductRestEndpointPageId"]),
    ),
    payload: Schemas.UpdateProductRestEndpointPageRequest.mapFields(
      Fx.Struct.pick(["tryItState", "displayContent"]),
    ),
  },
  input: Schemas.UpdateProductRestEndpointPageRequest,
  output: Schemas.UpdateProductRestEndpointPageResponseContent,
  errors: [
    apiGatewayV2Errors.AccessDeniedException,
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const updateRouteOperation = {
  name: "UpdateRoute",
  method: "PATCH",
  path: "/v2/apis/:ApiId/routes/:RouteId",
  rest: {
    status: 201,
  },
  requestFields: {
    params: Schemas.UpdateRouteRequest.mapFields(
      Fx.Struct.pick(["RouteId", "ApiId"]),
    ),
    payload: Schemas.UpdateRouteRequest.mapFields(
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
  input: Schemas.UpdateRouteRequest,
  output: Schemas.UpdateRouteResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const updateRouteResponseOperation = {
  name: "UpdateRouteResponse",
  method: "PATCH",
  path: "/v2/apis/:ApiId/routes/:RouteId/routeresponses/:RouteResponseId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateRouteResponseRequest.mapFields(
      Fx.Struct.pick(["RouteResponseId", "RouteId", "ApiId"]),
    ),
    payload: Schemas.UpdateRouteResponseRequest.mapFields(
      Fx.Struct.pick([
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
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateStageRequest.mapFields(
      Fx.Struct.pick(["StageName", "ApiId"]),
    ),
    payload: Schemas.UpdateStageRequest.mapFields(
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
  input: Schemas.UpdateStageRequest,
  output: Schemas.UpdateStageResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.ConflictException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

const updateVpcLinkOperation = {
  name: "UpdateVpcLink",
  method: "PATCH",
  path: "/v2/vpclinks/:VpcLinkId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateVpcLinkRequest.mapFields(
      Fx.Struct.pick(["VpcLinkId"]),
    ),
    payload: Schemas.UpdateVpcLinkRequest.mapFields(Fx.Struct.pick(["name"])),
  },
  input: Schemas.UpdateVpcLinkRequest,
  output: Schemas.UpdateVpcLinkResponseContent,
  errors: [
    apiGatewayV2Errors.BadRequestException,
    apiGatewayV2Errors.NotFoundException,
    apiGatewayV2Errors.TooManyRequestsException,
  ],
} as const;

/** The makeApiGatewayV2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeApiGatewayV2Client = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(apiGatewayV2Service);
  const bindOperationPages = aws.bindOperationPages(apiGatewayV2Service);
  return {
    /** Creates an Api resource. */
    createApi: bindOperation(createApiOperation),
    /** Creates an API mapping. */
    createApiMapping: bindOperation(createApiMappingOperation),
    /** Creates an Authorizer for an API. */
    createAuthorizer: bindOperation(createAuthorizerOperation),
    /** Creates a Deployment for an API. */
    createDeployment: bindOperation(createDeploymentOperation),
    /** Creates a domain name. */
    createDomainName: bindOperation(createDomainNameOperation),
    /** Creates an Integration. */
    createIntegration: bindOperation(createIntegrationOperation),
    /** Creates an IntegrationResponses. */
    createIntegrationResponse: bindOperation(
      createIntegrationResponseOperation,
    ),
    /** Creates a Model for an API. */
    createModel: bindOperation(createModelOperation),
    /** Creates a portal. */
    createPortal: bindOperation(createPortalOperation),
    /** Creates a new portal product. */
    createPortalProduct: bindOperation(createPortalProductOperation),
    /** Creates a new product page for a portal product. */
    createProductPage: bindOperation(createProductPageOperation),
    /** Creates a product REST endpoint page for a portal product. */
    createProductRestEndpointPage: bindOperation(
      createProductRestEndpointPageOperation,
    ),
    /** Creates a Route for an API. */
    createRoute: bindOperation(createRouteOperation),
    /** Creates a RouteResponse for a Route. */
    createRouteResponse: bindOperation(createRouteResponseOperation),
    /** Creates a RoutingRule. */
    createRoutingRule: bindOperation(createRoutingRuleOperation),
    /** Creates a Stage for an API. */
    createStage: bindOperation(createStageOperation),
    /** Creates a VPC link. */
    createVpcLink: bindOperation(createVpcLinkOperation),
    /** Deletes the AccessLogSettings for a Stage. To disable access logging for a Stage, delete its AccessLogSettings. Success means AWS accepted the request. */
    deleteAccessLogSettings: bindOperation(deleteAccessLogSettingsOperation),
    /** Deletes an Api resource. Success means AWS accepted the request. */
    deleteApi: bindOperation(deleteApiOperation),
    /** Deletes an API mapping. Success means AWS accepted the request. */
    deleteApiMapping: bindOperation(deleteApiMappingOperation),
    /** Deletes an Authorizer. Success means AWS accepted the request. */
    deleteAuthorizer: bindOperation(deleteAuthorizerOperation),
    /** Deletes a CORS configuration. Success means AWS accepted the request. */
    deleteCorsConfiguration: bindOperation(deleteCorsConfigurationOperation),
    /** Deletes a Deployment. Success means AWS accepted the request. */
    deleteDeployment: bindOperation(deleteDeploymentOperation),
    /** Deletes a domain name. Success means AWS accepted the request. */
    deleteDomainName: bindOperation(deleteDomainNameOperation),
    /** Deletes an Integration. Success means AWS accepted the request. */
    deleteIntegration: bindOperation(deleteIntegrationOperation),
    /** Deletes an IntegrationResponses. Success means AWS accepted the request. */
    deleteIntegrationResponse: bindOperation(
      deleteIntegrationResponseOperation,
    ),
    /** Deletes a Model. Success means AWS accepted the request. */
    deleteModel: bindOperation(deleteModelOperation),
    /** Deletes a portal. Success means AWS accepted the request. */
    deletePortal: bindOperation(deletePortalOperation),
    /** Deletes a portal product. Success means AWS accepted the request. */
    deletePortalProduct: bindOperation(deletePortalProductOperation),
    /** Deletes the sharing policy for a portal product. Success means AWS accepted the request. */
    deletePortalProductSharingPolicy: bindOperation(
      deletePortalProductSharingPolicyOperation,
    ),
    /** Deletes a product page of a portal product. Success means AWS accepted the request. */
    deleteProductPage: bindOperation(deleteProductPageOperation),
    /** Deletes a product REST endpoint page. Success means AWS accepted the request. */
    deleteProductRestEndpointPage: bindOperation(
      deleteProductRestEndpointPageOperation,
    ),
    /** Deletes a Route. Success means AWS accepted the request. */
    deleteRoute: bindOperation(deleteRouteOperation),
    /** Deletes a route request parameter. Supported only for WebSocket APIs. Success means AWS accepted the request. */
    deleteRouteRequestParameter: bindOperation(
      deleteRouteRequestParameterOperation,
    ),
    /** Deletes a RouteResponse. Success means AWS accepted the request. */
    deleteRouteResponse: bindOperation(deleteRouteResponseOperation),
    /** Deletes the RouteSettings for a stage. Success means AWS accepted the request. */
    deleteRouteSettings: bindOperation(deleteRouteSettingsOperation),
    /** Deletes a routing rule. Success means AWS accepted the request. */
    deleteRoutingRule: bindOperation(deleteRoutingRuleOperation),
    /** Deletes a Stage. Success means AWS accepted the request. */
    deleteStage: bindOperation(deleteStageOperation),
    /** Deletes a VPC link. Success means AWS accepted the request. */
    deleteVpcLink: bindOperation(deleteVpcLinkOperation),
    /** Deletes the publication of a portal portal. Success means AWS accepted the request. */
    disablePortal: bindOperation(disablePortalOperation),
    /** The exportApi function calls AWS ExportApi. */
    exportApi: bindOperation(exportApiOperation),
    /** Gets an Api resource. */
    getApi: bindOperation(getApiOperation),
    /** Gets an API mapping. */
    getApiMapping: bindOperation(getApiMappingOperation),
    /** Gets API mappings. */
    getApiMappings: bindOperation(getApiMappingsOperation),
    /** Gets a collection of Api resources. */
    getApis: bindOperation(getApisOperation),
    /** Gets an Authorizer. */
    getAuthorizer: bindOperation(getAuthorizerOperation),
    /** Gets the Authorizers for an API. */
    getAuthorizers: bindOperation(getAuthorizersOperation),
    /** Gets a Deployment. */
    getDeployment: bindOperation(getDeploymentOperation),
    /** Gets the Deployments for an API. */
    getDeployments: bindOperation(getDeploymentsOperation),
    /** Gets a domain name. */
    getDomainName: bindOperation(getDomainNameOperation),
    /** Gets the domain names for an AWS account. */
    getDomainNames: bindOperation(getDomainNamesOperation),
    /** Gets an Integration. */
    getIntegration: bindOperation(getIntegrationOperation),
    /** Gets an IntegrationResponses. */
    getIntegrationResponse: bindOperation(getIntegrationResponseOperation),
    /** Gets the IntegrationResponses for an Integration. */
    getIntegrationResponses: bindOperation(getIntegrationResponsesOperation),
    /** Gets the Integrations for an API. */
    getIntegrations: bindOperation(getIntegrationsOperation),
    /** Gets a Model. */
    getModel: bindOperation(getModelOperation),
    /** Gets a model template. */
    getModelTemplate: bindOperation(getModelTemplateOperation),
    /** Gets the Models for an API. */
    getModels: bindOperation(getModelsOperation),
    /** Gets a portal. */
    getPortal: bindOperation(getPortalOperation),
    /** Gets a portal product. */
    getPortalProduct: bindOperation(getPortalProductOperation),
    /** Gets the sharing policy for a portal product. */
    getPortalProductSharingPolicy: bindOperation(
      getPortalProductSharingPolicyOperation,
    ),
    /** Gets a product page of a portal product. */
    getProductPage: bindOperation(getProductPageOperation),
    /** Gets a product REST endpoint page. */
    getProductRestEndpointPage: bindOperation(
      getProductRestEndpointPageOperation,
    ),
    /** Gets a Route. */
    getRoute: bindOperation(getRouteOperation),
    /** Gets a RouteResponse. */
    getRouteResponse: bindOperation(getRouteResponseOperation),
    /** Gets the RouteResponses for a Route. */
    getRouteResponses: bindOperation(getRouteResponsesOperation),
    /** Gets the Routes for an API. */
    getRoutes: bindOperation(getRoutesOperation),
    /** Gets a routing rule. */
    getRoutingRule: bindOperation(getRoutingRuleOperation),
    /** Gets a Stage. */
    getStage: bindOperation(getStageOperation),
    /** Gets the Stages for an API. */
    getStages: bindOperation(getStagesOperation),
    /** Gets a collection of Tag resources. */
    getTags: bindOperation(getTagsOperation),
    /** Gets a VPC link. */
    getVpcLink: bindOperation(getVpcLinkOperation),
    /** Gets a collection of VPC links. */
    getVpcLinks: bindOperation(getVpcLinksOperation),
    /** Imports an API. */
    importApi: bindOperation(importApiOperation),
    /** Lists portal products. */
    listPortalProducts: bindOperation(listPortalProductsOperation),
    /** Lists portals. */
    listPortals: bindOperation(listPortalsOperation),
    /** Lists the product pages for a portal product. */
    listProductPages: bindOperation(listProductPagesOperation),
    /** Lists the product REST endpoint pages of a portal product. */
    listProductRestEndpointPages: bindOperation(
      listProductRestEndpointPagesOperation,
    ),
    /** Lists routing rules. This call returns one page. Use listRoutingRulesPages to read subsequent pages. */
    listRoutingRules: bindOperation(listRoutingRulesOperation),
    /** Creates a portal preview. Success means AWS accepted the request. */
    previewPortal: bindOperation(previewPortalOperation),
    /** Publishes a portal. Success means AWS accepted the request. */
    publishPortal: bindOperation(publishPortalOperation),
    /** Updates the sharing policy for a portal product. Success means AWS accepted the request. */
    putPortalProductSharingPolicy: bindOperation(
      putPortalProductSharingPolicyOperation,
    ),
    /** Updates a routing rule. */
    putRoutingRule: bindOperation(putRoutingRuleOperation),
    /** Puts an Api resource. */
    reimportApi: bindOperation(reimportApiOperation),
    /** Resets all authorizer cache entries on a stage. Supported only for HTTP APIs. Success means AWS accepted the request. */
    resetAuthorizersCache: bindOperation(resetAuthorizersCacheOperation),
    /** Creates a new Tag resource to represent a tag. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Deletes a Tag. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Updates an Api resource. */
    updateApi: bindOperation(updateApiOperation),
    /** The API mapping. */
    updateApiMapping: bindOperation(updateApiMappingOperation),
    /** Updates an Authorizer. */
    updateAuthorizer: bindOperation(updateAuthorizerOperation),
    /** Updates a Deployment. */
    updateDeployment: bindOperation(updateDeploymentOperation),
    /** Updates a domain name. */
    updateDomainName: bindOperation(updateDomainNameOperation),
    /** Updates an Integration. */
    updateIntegration: bindOperation(updateIntegrationOperation),
    /** Updates an IntegrationResponses. */
    updateIntegrationResponse: bindOperation(
      updateIntegrationResponseOperation,
    ),
    /** Updates a Model. */
    updateModel: bindOperation(updateModelOperation),
    /** Updates a portal. */
    updatePortal: bindOperation(updatePortalOperation),
    /** Updates the portal product. */
    updatePortalProduct: bindOperation(updatePortalProductOperation),
    /** Updates a product page of a portal product. */
    updateProductPage: bindOperation(updateProductPageOperation),
    /** Updates a product REST endpoint page. */
    updateProductRestEndpointPage: bindOperation(
      updateProductRestEndpointPageOperation,
    ),
    /** Updates a Route. */
    updateRoute: bindOperation(updateRouteOperation),
    /** Updates a RouteResponse. */
    updateRouteResponse: bindOperation(updateRouteResponseOperation),
    /** Updates a Stage. */
    updateStage: bindOperation(updateStageOperation),
    /** Updates a VPC link. */
    updateVpcLink: bindOperation(updateVpcLinkOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRoutingRulesPages: bindOperationPages(listRoutingRulesOperation),
  };
});
