import { AwsClient } from "@nomoss/aws";
import { awsHttpBlobBody } from "@nomoss/aws/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import * as Schemas from "./schemas.js";

export const appSyncService: AwsServiceDefinition = {
  service: "com.amazonaws.appsync#AWSDeepdishControlPlaneService",
  version: "2017-07-25",
  protocol: "restJson1",
  signingName: "appsync",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appsync.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://appsync.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appsync.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appsync.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appsync.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appsync.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appsync-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://appsync-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appsync-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appsync-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appsync-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appsync-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appsync.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://appsync.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appsync.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appsync.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appsync.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appsync.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://appsync-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://appsync-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://appsync-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://appsync-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://appsync-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://appsync-fips.{region}.api.amazonwebservices.eu",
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

const appSyncErrors = {
  AccessDeniedException: {
    name: "AccessDeniedException",
    retryable: null,
    schema: Schemas.AccessDeniedException,
  },
  BadRequestException: {
    name: "BadRequestException",
    retryable: null,
    schema: Schemas.BadRequestException,
  },
  InternalFailureException: {
    name: "InternalFailureException",
    retryable: null,
    schema: Schemas.InternalFailureException,
  },
  NotFoundException: {
    name: "NotFoundException",
    retryable: null,
    schema: Schemas.NotFoundException,
  },
  ConcurrentModificationException: {
    name: "ConcurrentModificationException",
    retryable: null,
    schema: Schemas.ConcurrentModificationException,
  },
  LimitExceededException: {
    name: "LimitExceededException",
    retryable: null,
    schema: Schemas.LimitExceededException,
  },
  UnauthorizedException: {
    name: "UnauthorizedException",
    retryable: null,
    schema: Schemas.UnauthorizedException,
  },
  ServiceQuotaExceededException: {
    name: "ServiceQuotaExceededException",
    retryable: null,
    schema: Schemas.ServiceQuotaExceededException,
  },
  ApiKeyLimitExceededException: {
    name: "ApiKeyLimitExceededException",
    retryable: null,
    schema: Schemas.ApiKeyLimitExceededException,
  },
  ApiKeyValidityOutOfBoundsException: {
    name: "ApiKeyValidityOutOfBoundsException",
    retryable: null,
    schema: Schemas.ApiKeyValidityOutOfBoundsException,
  },
  ConflictException: {
    name: "ConflictException",
    retryable: null,
    schema: Schemas.ConflictException,
  },
  ApiLimitExceededException: {
    name: "ApiLimitExceededException",
    retryable: null,
    schema: Schemas.ApiLimitExceededException,
  },
  GraphQLSchemaException: {
    name: "GraphQLSchemaException",
    retryable: null,
    schema: Schemas.GraphQLSchemaException,
  },
};

const associateApiOperation = {
  name: "AssociateApi",
  method: "POST",
  path: "/v1/domainnames/:domainName/apiassociation",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.AssociateApiRequest.mapFields(
      Fx.Struct.pick(["domainName"]),
    ),
    payload: Schemas.AssociateApiRequest.mapFields(Fx.Struct.pick(["apiId"])),
  },
  input: Schemas.AssociateApiRequest,
  output: Schemas.AssociateApiResponseContent,
  errors: [
    appSyncErrors.AccessDeniedException,
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
  ],
} as const;

const associateMergedGraphqlApiOperation = {
  name: "AssociateMergedGraphqlApi",
  method: "POST",
  path: "/v1/sourceApis/:sourceApiIdentifier/mergedApiAssociations",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.AssociateMergedGraphqlApiRequest.mapFields(
      Fx.Struct.pick(["sourceApiIdentifier"]),
    ),
    payload: Schemas.AssociateMergedGraphqlApiRequest.mapFields(
      Fx.Struct.pick([
        "mergedApiIdentifier",
        "sourceApiAssociationConfig",
        "description",
      ]),
    ),
  },
  input: Schemas.AssociateMergedGraphqlApiRequest,
  output: Schemas.AssociateMergedGraphqlApiResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.LimitExceededException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const associateSourceGraphqlApiOperation = {
  name: "AssociateSourceGraphqlApi",
  method: "POST",
  path: "/v1/mergedApis/:mergedApiIdentifier/sourceApiAssociations",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.AssociateSourceGraphqlApiRequest.mapFields(
      Fx.Struct.pick(["mergedApiIdentifier"]),
    ),
    payload: Schemas.AssociateSourceGraphqlApiRequest.mapFields(
      Fx.Struct.pick([
        "sourceApiAssociationConfig",
        "sourceApiIdentifier",
        "description",
      ]),
    ),
  },
  input: Schemas.AssociateSourceGraphqlApiRequest,
  output: Schemas.AssociateSourceGraphqlApiResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.LimitExceededException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const createApiOperation = {
  name: "CreateApi",
  method: "POST",
  path: "/v2/apis",
  rest: {
    status: 200,
  },
  requestFields: {
    payload: Schemas.CreateApiRequest.mapFields(
      Fx.Struct.pick(["eventConfig", "ownerContact", "name", "tags"]),
    ),
  },
  input: Schemas.CreateApiRequest,
  output: Schemas.CreateApiResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.ServiceQuotaExceededException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const createApiCacheOperation = {
  name: "CreateApiCache",
  method: "POST",
  path: "/v1/apis/:apiId/ApiCaches",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.CreateApiCacheRequest.mapFields(Fx.Struct.pick(["apiId"])),
    payload: Schemas.CreateApiCacheRequest.mapFields(
      Fx.Struct.pick([
        "apiCachingBehavior",
        "atRestEncryptionEnabled",
        "healthMetricsConfig",
        "transitEncryptionEnabled",
        "type",
        "ttl",
      ]),
    ),
  },
  input: Schemas.CreateApiCacheRequest,
  output: Schemas.CreateApiCacheResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const createApiKeyOperation = {
  name: "CreateApiKey",
  method: "POST",
  path: "/v1/apis/:apiId/apikeys",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.CreateApiKeyRequest.mapFields(Fx.Struct.pick(["apiId"])),
    payload: Schemas.CreateApiKeyRequest.mapFields(
      Fx.Struct.pick(["expires", "description"]),
    ),
  },
  input: Schemas.CreateApiKeyRequest,
  output: Schemas.CreateApiKeyResponseContent,
  errors: [
    appSyncErrors.ApiKeyLimitExceededException,
    appSyncErrors.ApiKeyValidityOutOfBoundsException,
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.LimitExceededException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const createChannelNamespaceOperation = {
  name: "CreateChannelNamespace",
  method: "POST",
  path: "/v2/apis/:apiId/channelNamespaces",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.CreateChannelNamespaceRequest.mapFields(
      Fx.Struct.pick(["apiId"]),
    ),
    payload: Schemas.CreateChannelNamespaceRequest.mapFields(
      Fx.Struct.pick([
        "codeHandlers",
        "publishAuthModes",
        "handlerConfigs",
        "subscribeAuthModes",
        "name",
        "tags",
      ]),
    ),
  },
  input: Schemas.CreateChannelNamespaceRequest,
  output: Schemas.CreateChannelNamespaceResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.ConflictException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.ServiceQuotaExceededException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const createDataSourceOperation = {
  name: "CreateDataSource",
  method: "POST",
  path: "/v1/apis/:apiId/datasources",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.CreateDataSourceRequest.mapFields(
      Fx.Struct.pick(["apiId"]),
    ),
    payload: Schemas.CreateDataSourceRequest.mapFields(
      Fx.Struct.pick([
        "description",
        "metricsConfig",
        "eventBridgeConfig",
        "type",
        "lambdaConfig",
        "dynamodbConfig",
        "elasticsearchConfig",
        "httpConfig",
        "relationalDatabaseConfig",
        "name",
        "serviceRoleArn",
        "openSearchServiceConfig",
      ]),
    ),
  },
  input: Schemas.CreateDataSourceRequest,
  output: Schemas.CreateDataSourceResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const createDomainNameOperation = {
  name: "CreateDomainName",
  method: "POST",
  path: "/v1/domainnames",
  rest: {
    status: 200,
  },
  requestFields: {
    payload: Schemas.CreateDomainNameRequest.mapFields(
      Fx.Struct.pick(["certificateArn", "domainName", "description", "tags"]),
    ),
  },
  input: Schemas.CreateDomainNameRequest,
  output: Schemas.CreateDomainNameResponseContent,
  errors: [
    appSyncErrors.AccessDeniedException,
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
  ],
} as const;

const createFunctionOperation = {
  name: "CreateFunction",
  method: "POST",
  path: "/v1/apis/:apiId/functions",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.CreateFunctionRequest.mapFields(Fx.Struct.pick(["apiId"])),
    payload: Schemas.CreateFunctionRequest.mapFields(
      Fx.Struct.pick([
        "responseMappingTemplate",
        "code",
        "functionVersion",
        "maxBatchSize",
        "name",
        "description",
        "syncConfig",
        "runtime",
        "dataSourceName",
        "requestMappingTemplate",
      ]),
    ),
  },
  input: Schemas.CreateFunctionRequest,
  output: Schemas.CreateFunctionResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const createGraphqlApiOperation = {
  name: "CreateGraphqlApi",
  method: "POST",
  path: "/v1/apis",
  rest: {
    status: 200,
  },
  requestFields: {
    payload: Schemas.CreateGraphqlApiRequest.mapFields(
      Fx.Struct.pick([
        "additionalAuthenticationProviders",
        "logConfig",
        "xrayEnabled",
        "visibility",
        "resolverCountLimit",
        "userPoolConfig",
        "enhancedMetricsConfig",
        "queryDepthLimit",
        "tags",
        "lambdaAuthorizerConfig",
        "ownerContact",
        "openIDConnectConfig",
        "introspectionConfig",
        "name",
        "authenticationType",
        "apiType",
        "mergedApiExecutionRoleArn",
      ]),
    ),
  },
  input: Schemas.CreateGraphqlApiRequest,
  output: Schemas.CreateGraphqlApiResponseContent,
  errors: [
    appSyncErrors.ApiLimitExceededException,
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.LimitExceededException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const createResolverOperation = {
  name: "CreateResolver",
  method: "POST",
  path: "/v1/apis/:apiId/types/:typeName/resolvers",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.CreateResolverRequest.mapFields(
      Fx.Struct.pick(["typeName", "apiId"]),
    ),
    payload: Schemas.CreateResolverRequest.mapFields(
      Fx.Struct.pick([
        "fieldName",
        "code",
        "pipelineConfig",
        "maxBatchSize",
        "kind",
        "runtime",
        "metricsConfig",
        "dataSourceName",
        "requestMappingTemplate",
        "responseMappingTemplate",
        "syncConfig",
        "cachingConfig",
      ]),
    ),
  },
  input: Schemas.CreateResolverRequest,
  output: Schemas.CreateResolverResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const createTypeOperation = {
  name: "CreateType",
  method: "POST",
  path: "/v1/apis/:apiId/types",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.CreateTypeRequest.mapFields(Fx.Struct.pick(["apiId"])),
    payload: Schemas.CreateTypeRequest.mapFields(
      Fx.Struct.pick(["format", "definition"]),
    ),
  },
  input: Schemas.CreateTypeRequest,
  output: Schemas.CreateTypeResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const deleteApiOperation = {
  name: "DeleteApi",
  method: "DELETE",
  path: "/v2/apis/:apiId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.DeleteApiRequest.mapFields(Fx.Struct.pick(["apiId"])),
  },
  input: Schemas.DeleteApiRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    appSyncErrors.AccessDeniedException,
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const deleteApiCacheOperation = {
  name: "DeleteApiCache",
  method: "DELETE",
  path: "/v1/apis/:apiId/ApiCaches",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.DeleteApiCacheRequest.mapFields(Fx.Struct.pick(["apiId"])),
  },
  input: Schemas.DeleteApiCacheRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const deleteApiKeyOperation = {
  name: "DeleteApiKey",
  method: "DELETE",
  path: "/v1/apis/:apiId/apikeys/:id",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.DeleteApiKeyRequest.mapFields(
      Fx.Struct.pick(["id", "apiId"]),
    ),
  },
  input: Schemas.DeleteApiKeyRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const deleteChannelNamespaceOperation = {
  name: "DeleteChannelNamespace",
  method: "DELETE",
  path: "/v2/apis/:apiId/channelNamespaces/:name",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.DeleteChannelNamespaceRequest.mapFields(
      Fx.Struct.pick(["name", "apiId"]),
    ),
  },
  input: Schemas.DeleteChannelNamespaceRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    appSyncErrors.AccessDeniedException,
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const deleteDataSourceOperation = {
  name: "DeleteDataSource",
  method: "DELETE",
  path: "/v1/apis/:apiId/datasources/:name",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.DeleteDataSourceRequest.mapFields(
      Fx.Struct.pick(["name", "apiId"]),
    ),
  },
  input: Schemas.DeleteDataSourceRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const deleteDomainNameOperation = {
  name: "DeleteDomainName",
  method: "DELETE",
  path: "/v1/domainnames/:domainName",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.DeleteDomainNameRequest.mapFields(
      Fx.Struct.pick(["domainName"]),
    ),
  },
  input: Schemas.DeleteDomainNameRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    appSyncErrors.AccessDeniedException,
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
  ],
} as const;

const deleteFunctionOperation = {
  name: "DeleteFunction",
  method: "DELETE",
  path: "/v1/apis/:apiId/functions/:functionId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.DeleteFunctionRequest.mapFields(
      Fx.Struct.pick(["functionId", "apiId"]),
    ),
  },
  input: Schemas.DeleteFunctionRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const deleteGraphqlApiOperation = {
  name: "DeleteGraphqlApi",
  method: "DELETE",
  path: "/v1/apis/:apiId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.DeleteGraphqlApiRequest.mapFields(
      Fx.Struct.pick(["apiId"]),
    ),
  },
  input: Schemas.DeleteGraphqlApiRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    appSyncErrors.AccessDeniedException,
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const deleteResolverOperation = {
  name: "DeleteResolver",
  method: "DELETE",
  path: "/v1/apis/:apiId/types/:typeName/resolvers/:fieldName",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.DeleteResolverRequest.mapFields(
      Fx.Struct.pick(["fieldName", "typeName", "apiId"]),
    ),
  },
  input: Schemas.DeleteResolverRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const deleteTypeOperation = {
  name: "DeleteType",
  method: "DELETE",
  path: "/v1/apis/:apiId/types/:typeName",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.DeleteTypeRequest.mapFields(
      Fx.Struct.pick(["typeName", "apiId"]),
    ),
  },
  input: Schemas.DeleteTypeRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const disassociateApiOperation = {
  name: "DisassociateApi",
  method: "DELETE",
  path: "/v1/domainnames/:domainName/apiassociation",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.DisassociateApiRequest.mapFields(
      Fx.Struct.pick(["domainName"]),
    ),
  },
  input: Schemas.DisassociateApiRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    appSyncErrors.AccessDeniedException,
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
  ],
} as const;

const disassociateMergedGraphqlApiOperation = {
  name: "DisassociateMergedGraphqlApi",
  method: "DELETE",
  path: "/v1/sourceApis/:sourceApiIdentifier/mergedApiAssociations/:associationId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.DisassociateMergedGraphqlApiRequest.mapFields(
      Fx.Struct.pick(["sourceApiIdentifier", "associationId"]),
    ),
  },
  input: Schemas.DisassociateMergedGraphqlApiRequest,
  output: Schemas.DisassociateMergedGraphqlApiResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const disassociateSourceGraphqlApiOperation = {
  name: "DisassociateSourceGraphqlApi",
  method: "DELETE",
  path: "/v1/mergedApis/:mergedApiIdentifier/sourceApiAssociations/:associationId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.DisassociateSourceGraphqlApiRequest.mapFields(
      Fx.Struct.pick(["mergedApiIdentifier", "associationId"]),
    ),
  },
  input: Schemas.DisassociateSourceGraphqlApiRequest,
  output: Schemas.DisassociateSourceGraphqlApiResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const evaluateCodeOperation = {
  name: "EvaluateCode",
  method: "POST",
  path: "/v1/dataplane-evaluatecode",
  rest: {
    status: 200,
  },
  requestFields: {
    payload: Schemas.EvaluateCodeRequest.mapFields(
      Fx.Struct.pick(["code", "function", "context", "runtime"]),
    ),
  },
  input: Schemas.EvaluateCodeRequest,
  output: Schemas.EvaluateCodeResponseContent,
  errors: [
    appSyncErrors.AccessDeniedException,
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
  ],
} as const;

const evaluateMappingTemplateOperation = {
  name: "EvaluateMappingTemplate",
  method: "POST",
  path: "/v1/dataplane-evaluatetemplate",
  rest: {
    status: 200,
  },
  requestFields: {
    payload: Schemas.EvaluateMappingTemplateRequest.mapFields(
      Fx.Struct.pick(["template", "context"]),
    ),
  },
  input: Schemas.EvaluateMappingTemplateRequest,
  output: Schemas.EvaluateMappingTemplateResponseContent,
  errors: [
    appSyncErrors.AccessDeniedException,
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
  ],
} as const;

const flushApiCacheOperation = {
  name: "FlushApiCache",
  method: "DELETE",
  path: "/v1/apis/:apiId/FlushCache",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.FlushApiCacheRequest.mapFields(Fx.Struct.pick(["apiId"])),
  },
  input: Schemas.FlushApiCacheRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const getApiOperation = {
  name: "GetApi",
  method: "GET",
  path: "/v2/apis/:apiId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetApiRequest.mapFields(Fx.Struct.pick(["apiId"])),
  },
  input: Schemas.GetApiRequest,
  output: Schemas.GetApiResponseContent,
  errors: [
    appSyncErrors.AccessDeniedException,
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const getApiAssociationOperation = {
  name: "GetApiAssociation",
  method: "GET",
  path: "/v1/domainnames/:domainName/apiassociation",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetApiAssociationRequest.mapFields(
      Fx.Struct.pick(["domainName"]),
    ),
  },
  input: Schemas.GetApiAssociationRequest,
  output: Schemas.GetApiAssociationResponseContent,
  errors: [
    appSyncErrors.AccessDeniedException,
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
  ],
} as const;

const getApiCacheOperation = {
  name: "GetApiCache",
  method: "GET",
  path: "/v1/apis/:apiId/ApiCaches",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetApiCacheRequest.mapFields(Fx.Struct.pick(["apiId"])),
  },
  input: Schemas.GetApiCacheRequest,
  output: Schemas.GetApiCacheResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const getChannelNamespaceOperation = {
  name: "GetChannelNamespace",
  method: "GET",
  path: "/v2/apis/:apiId/channelNamespaces/:name",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetChannelNamespaceRequest.mapFields(
      Fx.Struct.pick(["name", "apiId"]),
    ),
  },
  input: Schemas.GetChannelNamespaceRequest,
  output: Schemas.GetChannelNamespaceResponseContent,
  errors: [
    appSyncErrors.AccessDeniedException,
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const getDataSourceOperation = {
  name: "GetDataSource",
  method: "GET",
  path: "/v1/apis/:apiId/datasources/:name",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetDataSourceRequest.mapFields(
      Fx.Struct.pick(["name", "apiId"]),
    ),
  },
  input: Schemas.GetDataSourceRequest,
  output: Schemas.GetDataSourceResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const getDataSourceIntrospectionOperation = {
  name: "GetDataSourceIntrospection",
  method: "GET",
  path: "/v1/datasources/introspections/:introspectionId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetDataSourceIntrospectionRequest.mapFields(
      Fx.Struct.pick(["introspectionId"]),
    ),
    query: Schemas.GetDataSourceIntrospectionRequest.mapFields(
      Fx.Struct.pick(["includeModelsSDL", "nextToken", "maxResults"]),
    ),
  },
  input: Schemas.GetDataSourceIntrospectionRequest,
  output: Schemas.GetDataSourceIntrospectionResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
  ],
} as const;

const getDomainNameOperation = {
  name: "GetDomainName",
  method: "GET",
  path: "/v1/domainnames/:domainName",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetDomainNameRequest.mapFields(
      Fx.Struct.pick(["domainName"]),
    ),
  },
  input: Schemas.GetDomainNameRequest,
  output: Schemas.GetDomainNameResponseContent,
  errors: [
    appSyncErrors.AccessDeniedException,
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
  ],
} as const;

const getFunctionOperation = {
  name: "GetFunction",
  method: "GET",
  path: "/v1/apis/:apiId/functions/:functionId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetFunctionRequest.mapFields(
      Fx.Struct.pick(["functionId", "apiId"]),
    ),
  },
  input: Schemas.GetFunctionRequest,
  output: Schemas.GetFunctionResponseContent,
  errors: [
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const getGraphqlApiOperation = {
  name: "GetGraphqlApi",
  method: "GET",
  path: "/v1/apis/:apiId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetGraphqlApiRequest.mapFields(Fx.Struct.pick(["apiId"])),
  },
  input: Schemas.GetGraphqlApiRequest,
  output: Schemas.GetGraphqlApiResponseContent,
  errors: [
    appSyncErrors.AccessDeniedException,
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const getGraphqlApiEnvironmentVariablesOperation = {
  name: "GetGraphqlApiEnvironmentVariables",
  method: "GET",
  path: "/v1/apis/:apiId/environmentVariables",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetGraphqlApiEnvironmentVariablesRequest.mapFields(
      Fx.Struct.pick(["apiId"]),
    ),
  },
  input: Schemas.GetGraphqlApiEnvironmentVariablesRequest,
  output: Schemas.GetGraphqlApiEnvironmentVariablesResponseContent,
  errors: [
    appSyncErrors.AccessDeniedException,
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const getIntrospectionSchemaOperation = {
  name: "GetIntrospectionSchema",
  method: "GET",
  path: "/v1/apis/:apiId/schema",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetIntrospectionSchemaRequest.mapFields(
      Fx.Struct.pick(["apiId"]),
    ),
    query: Schemas.GetIntrospectionSchemaRequest.mapFields(
      Fx.Struct.pick(["includeDirectives", "format"]),
    ),
  },
  input: Schemas.GetIntrospectionSchemaRequest,
  output: Schemas.GetIntrospectionSchemaResponse.pipe(
    HttpApiSchema.encodeToWithHeaders(
      {
        body: awsHttpBlobBody("schema", "application/octet-stream"),
        headers: {},
      },
      {
        decode: (response) =>
          Fx.Struct.assign(
            response.body,
            Fx.Struct.renameKeys(response.headers, {}),
          ),
        encode: (value) => ({
          body: Fx.Struct.pick(value, ["schema"]),
          headers: Fx.Struct.renameKeys(value, {}),
        }),
      },
    ),
  ),
  errors: [
    appSyncErrors.GraphQLSchemaException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const getResolverOperation = {
  name: "GetResolver",
  method: "GET",
  path: "/v1/apis/:apiId/types/:typeName/resolvers/:fieldName",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetResolverRequest.mapFields(
      Fx.Struct.pick(["fieldName", "typeName", "apiId"]),
    ),
  },
  input: Schemas.GetResolverRequest,
  output: Schemas.GetResolverResponseContent,
  errors: [
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const getSchemaCreationStatusOperation = {
  name: "GetSchemaCreationStatus",
  method: "GET",
  path: "/v1/apis/:apiId/schemacreation",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetSchemaCreationStatusRequest.mapFields(
      Fx.Struct.pick(["apiId"]),
    ),
  },
  input: Schemas.GetSchemaCreationStatusRequest,
  output: Schemas.GetSchemaCreationStatusResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const getSourceApiAssociationOperation = {
  name: "GetSourceApiAssociation",
  method: "GET",
  path: "/v1/mergedApis/:mergedApiIdentifier/sourceApiAssociations/:associationId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetSourceApiAssociationRequest.mapFields(
      Fx.Struct.pick(["mergedApiIdentifier", "associationId"]),
    ),
  },
  input: Schemas.GetSourceApiAssociationRequest,
  output: Schemas.GetSourceApiAssociationResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const getTypeOperation = {
  name: "GetType",
  method: "GET",
  path: "/v1/apis/:apiId/types/:typeName",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.GetTypeRequest.mapFields(
      Fx.Struct.pick(["typeName", "apiId"]),
    ),
    query: Schemas.GetTypeRequest.mapFields(Fx.Struct.pick(["format"])),
  },
  input: Schemas.GetTypeRequest,
  output: Schemas.GetTypeResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const listApiKeysOperation = {
  name: "ListApiKeys",
  method: "GET",
  path: "/v1/apis/:apiId/apikeys",
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
  },
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.ListApiKeysRequest.mapFields(Fx.Struct.pick(["apiId"])),
    query: Schemas.ListApiKeysRequest.mapFields(
      Fx.Struct.pick(["nextToken", "maxResults"]),
    ),
  },
  input: Schemas.ListApiKeysRequest,
  output: Schemas.ListApiKeysResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const listApisOperation = {
  name: "ListApis",
  method: "GET",
  path: "/v2/apis",
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
  },
  rest: {
    status: 200,
  },
  requestFields: {
    query: Schemas.ListApisRequest.mapFields(
      Fx.Struct.pick(["nextToken", "maxResults"]),
    ),
  },
  input: Schemas.ListApisRequest,
  output: Schemas.ListApisResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const listChannelNamespacesOperation = {
  name: "ListChannelNamespaces",
  method: "GET",
  path: "/v2/apis/:apiId/channelNamespaces",
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
  },
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.ListChannelNamespacesRequest.mapFields(
      Fx.Struct.pick(["apiId"]),
    ),
    query: Schemas.ListChannelNamespacesRequest.mapFields(
      Fx.Struct.pick(["nextToken", "maxResults"]),
    ),
  },
  input: Schemas.ListChannelNamespacesRequest,
  output: Schemas.ListChannelNamespacesResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const listDataSourcesOperation = {
  name: "ListDataSources",
  method: "GET",
  path: "/v1/apis/:apiId/datasources",
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
  },
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.ListDataSourcesRequest.mapFields(Fx.Struct.pick(["apiId"])),
    query: Schemas.ListDataSourcesRequest.mapFields(
      Fx.Struct.pick(["nextToken", "maxResults"]),
    ),
  },
  input: Schemas.ListDataSourcesRequest,
  output: Schemas.ListDataSourcesResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const listDomainNamesOperation = {
  name: "ListDomainNames",
  method: "GET",
  path: "/v1/domainnames",
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
  },
  rest: {
    status: 200,
  },
  requestFields: {
    query: Schemas.ListDomainNamesRequest.mapFields(
      Fx.Struct.pick(["nextToken", "maxResults"]),
    ),
  },
  input: Schemas.ListDomainNamesRequest,
  output: Schemas.ListDomainNamesResponseContent,
  errors: [
    appSyncErrors.AccessDeniedException,
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
  ],
} as const;

const listFunctionsOperation = {
  name: "ListFunctions",
  method: "GET",
  path: "/v1/apis/:apiId/functions",
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
  },
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.ListFunctionsRequest.mapFields(Fx.Struct.pick(["apiId"])),
    query: Schemas.ListFunctionsRequest.mapFields(
      Fx.Struct.pick(["nextToken", "maxResults"]),
    ),
  },
  input: Schemas.ListFunctionsRequest,
  output: Schemas.ListFunctionsResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const listGraphqlApisOperation = {
  name: "ListGraphqlApis",
  method: "GET",
  path: "/v1/apis",
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
  },
  rest: {
    status: 200,
  },
  requestFields: {
    query: Schemas.ListGraphqlApisRequest.mapFields(
      Fx.Struct.pick(["owner", "nextToken", "maxResults", "apiType"]),
    ),
  },
  input: Schemas.ListGraphqlApisRequest,
  output: Schemas.ListGraphqlApisResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const listResolversOperation = {
  name: "ListResolvers",
  method: "GET",
  path: "/v1/apis/:apiId/types/:typeName/resolvers",
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
  },
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.ListResolversRequest.mapFields(
      Fx.Struct.pick(["typeName", "apiId"]),
    ),
    query: Schemas.ListResolversRequest.mapFields(
      Fx.Struct.pick(["nextToken", "maxResults"]),
    ),
  },
  input: Schemas.ListResolversRequest,
  output: Schemas.ListResolversResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const listResolversByFunctionOperation = {
  name: "ListResolversByFunction",
  method: "GET",
  path: "/v1/apis/:apiId/functions/:functionId/resolvers",
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
  },
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.ListResolversByFunctionRequest.mapFields(
      Fx.Struct.pick(["functionId", "apiId"]),
    ),
    query: Schemas.ListResolversByFunctionRequest.mapFields(
      Fx.Struct.pick(["nextToken", "maxResults"]),
    ),
  },
  input: Schemas.ListResolversByFunctionRequest,
  output: Schemas.ListResolversByFunctionResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const listSourceApiAssociationsOperation = {
  name: "ListSourceApiAssociations",
  method: "GET",
  path: "/v1/apis/:apiId/sourceApiAssociations",
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
  },
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.ListSourceApiAssociationsRequest.mapFields(
      Fx.Struct.pick(["apiId"]),
    ),
    query: Schemas.ListSourceApiAssociationsRequest.mapFields(
      Fx.Struct.pick(["nextToken", "maxResults"]),
    ),
  },
  input: Schemas.ListSourceApiAssociationsRequest,
  output: Schemas.ListSourceApiAssociationsResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "GET",
  path: "/v1/tags/:resourceArn",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.ListTagsForResourceRequest.mapFields(
      Fx.Struct.pick(["resourceArn"]),
    ),
  },
  input: Schemas.ListTagsForResourceRequest,
  output: Schemas.ListTagsForResourceResponseContent,
  errors: [
    appSyncErrors.AccessDeniedException,
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.LimitExceededException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const listTypesOperation = {
  name: "ListTypes",
  method: "GET",
  path: "/v1/apis/:apiId/types",
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
  },
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.ListTypesRequest.mapFields(Fx.Struct.pick(["apiId"])),
    query: Schemas.ListTypesRequest.mapFields(
      Fx.Struct.pick(["nextToken", "maxResults", "format"]),
    ),
  },
  input: Schemas.ListTypesRequest,
  output: Schemas.ListTypesResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const listTypesByAssociationOperation = {
  name: "ListTypesByAssociation",
  method: "GET",
  path: "/v1/mergedApis/:mergedApiIdentifier/sourceApiAssociations/:associationId/types",
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
  },
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.ListTypesByAssociationRequest.mapFields(
      Fx.Struct.pick(["mergedApiIdentifier", "associationId"]),
    ),
    query: Schemas.ListTypesByAssociationRequest.mapFields(
      Fx.Struct.pick(["nextToken", "maxResults", "format"]),
    ),
  },
  input: Schemas.ListTypesByAssociationRequest,
  output: Schemas.ListTypesByAssociationResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const putGraphqlApiEnvironmentVariablesOperation = {
  name: "PutGraphqlApiEnvironmentVariables",
  method: "PUT",
  path: "/v1/apis/:apiId/environmentVariables",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.PutGraphqlApiEnvironmentVariablesRequest.mapFields(
      Fx.Struct.pick(["apiId"]),
    ),
    payload: Schemas.PutGraphqlApiEnvironmentVariablesRequest.mapFields(
      Fx.Struct.pick(["environmentVariables"]),
    ),
  },
  input: Schemas.PutGraphqlApiEnvironmentVariablesRequest,
  output: Schemas.PutGraphqlApiEnvironmentVariablesResponseContent,
  errors: [
    appSyncErrors.AccessDeniedException,
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const startDataSourceIntrospectionOperation = {
  name: "StartDataSourceIntrospection",
  method: "POST",
  path: "/v1/datasources/introspections",
  rest: {
    status: 200,
  },
  requestFields: {
    payload: Schemas.StartDataSourceIntrospectionRequest.mapFields(
      Fx.Struct.pick(["rdsDataApiConfig"]),
    ),
  },
  input: Schemas.StartDataSourceIntrospectionRequest,
  output: Schemas.StartDataSourceIntrospectionResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const startSchemaCreationOperation = {
  name: "StartSchemaCreation",
  method: "POST",
  path: "/v1/apis/:apiId/schemacreation",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.StartSchemaCreationRequest.mapFields(
      Fx.Struct.pick(["apiId"]),
    ),
    payload: Schemas.StartSchemaCreationRequest.mapFields(
      Fx.Struct.pick(["definition"]),
    ),
  },
  input: Schemas.StartSchemaCreationRequest,
  output: Schemas.StartSchemaCreationResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const startSchemaMergeOperation = {
  name: "StartSchemaMerge",
  method: "POST",
  path: "/v1/mergedApis/:mergedApiIdentifier/sourceApiAssociations/:associationId/merge",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.StartSchemaMergeRequest.mapFields(
      Fx.Struct.pick(["mergedApiIdentifier", "associationId"]),
    ),
  },
  input: Schemas.StartSchemaMergeRequest,
  output: Schemas.StartSchemaMergeResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/v1/tags/:resourceArn",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.TagResourceRequest.mapFields(
      Fx.Struct.pick(["resourceArn"]),
    ),
    payload: Schemas.TagResourceRequest.mapFields(Fx.Struct.pick(["tags"])),
  },
  input: Schemas.TagResourceRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    appSyncErrors.AccessDeniedException,
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.LimitExceededException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "DELETE",
  path: "/v1/tags/:resourceArn",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UntagResourceRequest.mapFields(
      Fx.Struct.pick(["resourceArn"]),
    ),
    query: Schemas.UntagResourceRequest.mapFields(Fx.Struct.pick(["tagKeys"])),
  },
  input: Schemas.UntagResourceRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    appSyncErrors.AccessDeniedException,
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.LimitExceededException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const updateApiOperation = {
  name: "UpdateApi",
  method: "POST",
  path: "/v2/apis/:apiId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateApiRequest.mapFields(Fx.Struct.pick(["apiId"])),
    payload: Schemas.UpdateApiRequest.mapFields(
      Fx.Struct.pick(["eventConfig", "ownerContact", "name"]),
    ),
  },
  input: Schemas.UpdateApiRequest,
  output: Schemas.UpdateApiResponseContent,
  errors: [
    appSyncErrors.AccessDeniedException,
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const updateApiCacheOperation = {
  name: "UpdateApiCache",
  method: "POST",
  path: "/v1/apis/:apiId/ApiCaches/update",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateApiCacheRequest.mapFields(Fx.Struct.pick(["apiId"])),
    payload: Schemas.UpdateApiCacheRequest.mapFields(
      Fx.Struct.pick([
        "apiCachingBehavior",
        "healthMetricsConfig",
        "type",
        "ttl",
      ]),
    ),
  },
  input: Schemas.UpdateApiCacheRequest,
  output: Schemas.UpdateApiCacheResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const updateApiKeyOperation = {
  name: "UpdateApiKey",
  method: "POST",
  path: "/v1/apis/:apiId/apikeys/:id",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateApiKeyRequest.mapFields(
      Fx.Struct.pick(["id", "apiId"]),
    ),
    payload: Schemas.UpdateApiKeyRequest.mapFields(
      Fx.Struct.pick(["expires", "description"]),
    ),
  },
  input: Schemas.UpdateApiKeyRequest,
  output: Schemas.UpdateApiKeyResponseContent,
  errors: [
    appSyncErrors.ApiKeyValidityOutOfBoundsException,
    appSyncErrors.BadRequestException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.LimitExceededException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const updateChannelNamespaceOperation = {
  name: "UpdateChannelNamespace",
  method: "POST",
  path: "/v2/apis/:apiId/channelNamespaces/:name",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateChannelNamespaceRequest.mapFields(
      Fx.Struct.pick(["name", "apiId"]),
    ),
    payload: Schemas.UpdateChannelNamespaceRequest.mapFields(
      Fx.Struct.pick([
        "codeHandlers",
        "publishAuthModes",
        "handlerConfigs",
        "subscribeAuthModes",
      ]),
    ),
  },
  input: Schemas.UpdateChannelNamespaceRequest,
  output: Schemas.UpdateChannelNamespaceResponseContent,
  errors: [
    appSyncErrors.AccessDeniedException,
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const updateDataSourceOperation = {
  name: "UpdateDataSource",
  method: "POST",
  path: "/v1/apis/:apiId/datasources/:name",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateDataSourceRequest.mapFields(
      Fx.Struct.pick(["name", "apiId"]),
    ),
    payload: Schemas.UpdateDataSourceRequest.mapFields(
      Fx.Struct.pick([
        "description",
        "metricsConfig",
        "eventBridgeConfig",
        "type",
        "lambdaConfig",
        "dynamodbConfig",
        "elasticsearchConfig",
        "httpConfig",
        "relationalDatabaseConfig",
        "serviceRoleArn",
        "openSearchServiceConfig",
      ]),
    ),
  },
  input: Schemas.UpdateDataSourceRequest,
  output: Schemas.UpdateDataSourceResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const updateDomainNameOperation = {
  name: "UpdateDomainName",
  method: "POST",
  path: "/v1/domainnames/:domainName",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateDomainNameRequest.mapFields(
      Fx.Struct.pick(["domainName"]),
    ),
    payload: Schemas.UpdateDomainNameRequest.mapFields(
      Fx.Struct.pick(["description"]),
    ),
  },
  input: Schemas.UpdateDomainNameRequest,
  output: Schemas.UpdateDomainNameResponseContent,
  errors: [
    appSyncErrors.AccessDeniedException,
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
  ],
} as const;

const updateFunctionOperation = {
  name: "UpdateFunction",
  method: "POST",
  path: "/v1/apis/:apiId/functions/:functionId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateFunctionRequest.mapFields(
      Fx.Struct.pick(["functionId", "apiId"]),
    ),
    payload: Schemas.UpdateFunctionRequest.mapFields(
      Fx.Struct.pick([
        "responseMappingTemplate",
        "code",
        "functionVersion",
        "maxBatchSize",
        "name",
        "description",
        "syncConfig",
        "runtime",
        "dataSourceName",
        "requestMappingTemplate",
      ]),
    ),
  },
  input: Schemas.UpdateFunctionRequest,
  output: Schemas.UpdateFunctionResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const updateGraphqlApiOperation = {
  name: "UpdateGraphqlApi",
  method: "POST",
  path: "/v1/apis/:apiId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateGraphqlApiRequest.mapFields(
      Fx.Struct.pick(["apiId"]),
    ),
    payload: Schemas.UpdateGraphqlApiRequest.mapFields(
      Fx.Struct.pick([
        "additionalAuthenticationProviders",
        "logConfig",
        "xrayEnabled",
        "resolverCountLimit",
        "userPoolConfig",
        "enhancedMetricsConfig",
        "queryDepthLimit",
        "lambdaAuthorizerConfig",
        "ownerContact",
        "openIDConnectConfig",
        "introspectionConfig",
        "name",
        "authenticationType",
        "mergedApiExecutionRoleArn",
      ]),
    ),
  },
  input: Schemas.UpdateGraphqlApiRequest,
  output: Schemas.UpdateGraphqlApiResponseContent,
  errors: [
    appSyncErrors.AccessDeniedException,
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const updateResolverOperation = {
  name: "UpdateResolver",
  method: "POST",
  path: "/v1/apis/:apiId/types/:typeName/resolvers/:fieldName",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateResolverRequest.mapFields(
      Fx.Struct.pick(["fieldName", "typeName", "apiId"]),
    ),
    payload: Schemas.UpdateResolverRequest.mapFields(
      Fx.Struct.pick([
        "code",
        "pipelineConfig",
        "maxBatchSize",
        "kind",
        "runtime",
        "metricsConfig",
        "dataSourceName",
        "requestMappingTemplate",
        "responseMappingTemplate",
        "syncConfig",
        "cachingConfig",
      ]),
    ),
  },
  input: Schemas.UpdateResolverRequest,
  output: Schemas.UpdateResolverResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const updateSourceApiAssociationOperation = {
  name: "UpdateSourceApiAssociation",
  method: "POST",
  path: "/v1/mergedApis/:mergedApiIdentifier/sourceApiAssociations/:associationId",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateSourceApiAssociationRequest.mapFields(
      Fx.Struct.pick(["mergedApiIdentifier", "associationId"]),
    ),
    payload: Schemas.UpdateSourceApiAssociationRequest.mapFields(
      Fx.Struct.pick(["sourceApiAssociationConfig", "description"]),
    ),
  },
  input: Schemas.UpdateSourceApiAssociationRequest,
  output: Schemas.UpdateSourceApiAssociationResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

const updateTypeOperation = {
  name: "UpdateType",
  method: "POST",
  path: "/v1/apis/:apiId/types/:typeName",
  rest: {
    status: 200,
  },
  requestFields: {
    params: Schemas.UpdateTypeRequest.mapFields(
      Fx.Struct.pick(["typeName", "apiId"]),
    ),
    payload: Schemas.UpdateTypeRequest.mapFields(
      Fx.Struct.pick(["format", "definition"]),
    ),
  },
  input: Schemas.UpdateTypeRequest,
  output: Schemas.UpdateTypeResponseContent,
  errors: [
    appSyncErrors.BadRequestException,
    appSyncErrors.ConcurrentModificationException,
    appSyncErrors.InternalFailureException,
    appSyncErrors.NotFoundException,
    appSyncErrors.UnauthorizedException,
  ],
} as const;

/** The makeAppSyncClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAppSyncClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(appSyncService);
  const bindOperationPages = aws.bindOperationPages(appSyncService);
  return {
    /** Maps an endpoint to your custom domain. */
    associateApi: bindOperation(associateApiOperation),
    /** Creates an association between a Merged API and source API using the source API's identifier. */
    associateMergedGraphqlApi: bindOperation(
      associateMergedGraphqlApiOperation,
    ),
    /** Creates an association between a Merged API and source API using the Merged API's identifier. */
    associateSourceGraphqlApi: bindOperation(
      associateSourceGraphqlApiOperation,
    ),
    /** Creates an Api object. Use this operation to create an AppSync API with your preferred configuration, such as an Event API that provides real-time message publishing and message subscriptions over WebSockets. */
    createApi: bindOperation(createApiOperation),
    /** Creates a cache for the GraphQL API. */
    createApiCache: bindOperation(createApiCacheOperation),
    /** Creates a unique key that you can distribute to clients who invoke your API. */
    createApiKey: bindOperation(createApiKeyOperation),
    /** Creates a ChannelNamespace for an Api. */
    createChannelNamespace: bindOperation(createChannelNamespaceOperation),
    /** Creates a DataSource object. */
    createDataSource: bindOperation(createDataSourceOperation),
    /** Creates a custom DomainName object. */
    createDomainName: bindOperation(createDomainNameOperation),
    /** Creates a Function object. */
    createFunction: bindOperation(createFunctionOperation),
    /** Creates a GraphqlApi object. */
    createGraphqlApi: bindOperation(createGraphqlApiOperation),
    /** Creates a Resolver object. */
    createResolver: bindOperation(createResolverOperation),
    /** Creates a Type object. */
    createType: bindOperation(createTypeOperation),
    /** Deletes an Api object Success means AWS accepted the request. */
    deleteApi: bindOperation(deleteApiOperation),
    /** Deletes an ApiCache object. Success means AWS accepted the request. */
    deleteApiCache: bindOperation(deleteApiCacheOperation),
    /** Deletes an API key. Success means AWS accepted the request. */
    deleteApiKey: bindOperation(deleteApiKeyOperation),
    /** Deletes a ChannelNamespace. Success means AWS accepted the request. */
    deleteChannelNamespace: bindOperation(deleteChannelNamespaceOperation),
    /** Deletes a DataSource object. Success means AWS accepted the request. */
    deleteDataSource: bindOperation(deleteDataSourceOperation),
    /** Deletes a custom DomainName object. Success means AWS accepted the request. */
    deleteDomainName: bindOperation(deleteDomainNameOperation),
    /** Deletes a Function. Success means AWS accepted the request. */
    deleteFunction: bindOperation(deleteFunctionOperation),
    /** Deletes a GraphqlApi object. Success means AWS accepted the request. */
    deleteGraphqlApi: bindOperation(deleteGraphqlApiOperation),
    /** Deletes a Resolver object. Success means AWS accepted the request. */
    deleteResolver: bindOperation(deleteResolverOperation),
    /** Deletes a Type object. Success means AWS accepted the request. */
    deleteType: bindOperation(deleteTypeOperation),
    /** Removes an ApiAssociation object from a custom domain. Success means AWS accepted the request. */
    disassociateApi: bindOperation(disassociateApiOperation),
    /** Deletes an association between a Merged API and source API using the source API's identifier and the association ID. */
    disassociateMergedGraphqlApi: bindOperation(
      disassociateMergedGraphqlApiOperation,
    ),
    /** Deletes an association between a Merged API and source API using the Merged API's identifier and the association ID. */
    disassociateSourceGraphqlApi: bindOperation(
      disassociateSourceGraphqlApiOperation,
    ),
    /** Evaluates the given code and returns the response. The code definition requirements depend on the specified runtime. For APPSYNC_JS runtimes, the code defines the request and response functions. The request function takes the incoming request after a GraphQL operation is parsed and converts it into a request configuration for the selected data source operation. The response function interprets responses from the data source and maps it to the shape of the GraphQL field output type. */
    evaluateCode: bindOperation(evaluateCodeOperation),
    /** Evaluates a given template and returns the response. The mapping template can be a request or response template. */
    evaluateMappingTemplate: bindOperation(evaluateMappingTemplateOperation),
    /** Flushes an ApiCache object. Success means AWS accepted the request. */
    flushApiCache: bindOperation(flushApiCacheOperation),
    /** Retrieves an Api object. */
    getApi: bindOperation(getApiOperation),
    /** Retrieves an ApiAssociation object. */
    getApiAssociation: bindOperation(getApiAssociationOperation),
    /** Retrieves an ApiCache object. */
    getApiCache: bindOperation(getApiCacheOperation),
    /** Retrieves the channel namespace for a specified Api. */
    getChannelNamespace: bindOperation(getChannelNamespaceOperation),
    /** Retrieves a DataSource object. */
    getDataSource: bindOperation(getDataSourceOperation),
    /** Retrieves the record of an existing introspection. If the retrieval is successful, the result of the instrospection will also be returned. If the retrieval fails the operation, an error message will be returned instead. */
    getDataSourceIntrospection: bindOperation(
      getDataSourceIntrospectionOperation,
    ),
    /** Retrieves a custom DomainName object. */
    getDomainName: bindOperation(getDomainNameOperation),
    /** Get a Function. */
    getFunction: bindOperation(getFunctionOperation),
    /** Retrieves a GraphqlApi object. */
    getGraphqlApi: bindOperation(getGraphqlApiOperation),
    /** Retrieves the list of environmental variable key-value pairs associated with an API by its ID value. */
    getGraphqlApiEnvironmentVariables: bindOperation(
      getGraphqlApiEnvironmentVariablesOperation,
    ),
    /** Retrieves the introspection schema for a GraphQL API. */
    getIntrospectionSchema: bindOperation(getIntrospectionSchemaOperation),
    /** Retrieves a Resolver object. */
    getResolver: bindOperation(getResolverOperation),
    /** Retrieves the current status of a schema creation operation. */
    getSchemaCreationStatus: bindOperation(getSchemaCreationStatusOperation),
    /** Retrieves a SourceApiAssociation object. */
    getSourceApiAssociation: bindOperation(getSourceApiAssociationOperation),
    /** Retrieves a Type object. */
    getType: bindOperation(getTypeOperation),
    /** Lists the API keys for a given API. This call returns one page. Use listApiKeysPages to read subsequent pages. */
    listApiKeys: bindOperation(listApiKeysOperation),
    /** Lists the APIs in your AppSync account. This call returns one page. Use listApisPages to read subsequent pages. */
    listApis: bindOperation(listApisOperation),
    /** Lists the channel namespaces for a specified Api. This call returns one page. Use listChannelNamespacesPages to read subsequent pages. */
    listChannelNamespaces: bindOperation(listChannelNamespacesOperation),
    /** Lists the data sources for a given API. This call returns one page. Use listDataSourcesPages to read subsequent pages. */
    listDataSources: bindOperation(listDataSourcesOperation),
    /** Lists multiple custom domain names. This call returns one page. Use listDomainNamesPages to read subsequent pages. */
    listDomainNames: bindOperation(listDomainNamesOperation),
    /** List multiple functions. This call returns one page. Use listFunctionsPages to read subsequent pages. */
    listFunctions: bindOperation(listFunctionsOperation),
    /** Lists your GraphQL APIs. This call returns one page. Use listGraphqlApisPages to read subsequent pages. */
    listGraphqlApis: bindOperation(listGraphqlApisOperation),
    /** Lists the resolvers for a given API and type. This call returns one page. Use listResolversPages to read subsequent pages. */
    listResolvers: bindOperation(listResolversOperation),
    /** List the resolvers that are associated with a specific function. This call returns one page. Use listResolversByFunctionPages to read subsequent pages. */
    listResolversByFunction: bindOperation(listResolversByFunctionOperation),
    /** Lists the SourceApiAssociationSummary data. This call returns one page. Use listSourceApiAssociationsPages to read subsequent pages. */
    listSourceApiAssociations: bindOperation(
      listSourceApiAssociationsOperation,
    ),
    /** Lists the tags for a resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** Lists the types for a given API. This call returns one page. Use listTypesPages to read subsequent pages. */
    listTypes: bindOperation(listTypesOperation),
    /** Lists Type objects by the source API association ID. This call returns one page. Use listTypesByAssociationPages to read subsequent pages. */
    listTypesByAssociation: bindOperation(listTypesByAssociationOperation),
    /** Creates a list of environmental variables in an API by its ID value. */
    putGraphqlApiEnvironmentVariables: bindOperation(
      putGraphqlApiEnvironmentVariablesOperation,
    ),
    /** Creates a new introspection. Returns the introspectionId of the new introspection after its creation. */
    startDataSourceIntrospection: bindOperation(
      startDataSourceIntrospectionOperation,
    ),
    /** Adds a new schema to your GraphQL API. */
    startSchemaCreation: bindOperation(startSchemaCreationOperation),
    /** Initiates a merge operation. Returns a status that shows the result of the merge operation. */
    startSchemaMerge: bindOperation(startSchemaMergeOperation),
    /** Tags a resource with user-supplied tags. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Untags a resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Updates an Api. */
    updateApi: bindOperation(updateApiOperation),
    /** Updates the cache for the GraphQL API. */
    updateApiCache: bindOperation(updateApiCacheOperation),
    /** Updates an API key. You can update the key as long as it's not deleted. */
    updateApiKey: bindOperation(updateApiKeyOperation),
    /** Updates a ChannelNamespace associated with an Api. */
    updateChannelNamespace: bindOperation(updateChannelNamespaceOperation),
    /** Updates a DataSource object. */
    updateDataSource: bindOperation(updateDataSourceOperation),
    /** Updates a custom DomainName object. */
    updateDomainName: bindOperation(updateDomainNameOperation),
    /** Updates a Function object. */
    updateFunction: bindOperation(updateFunctionOperation),
    /** Updates a GraphqlApi object. */
    updateGraphqlApi: bindOperation(updateGraphqlApiOperation),
    /** Updates a Resolver object. */
    updateResolver: bindOperation(updateResolverOperation),
    /** Updates some of the configuration choices of a particular source API association. */
    updateSourceApiAssociation: bindOperation(
      updateSourceApiAssociationOperation,
    ),
    /** Updates a Type object. */
    updateType: bindOperation(updateTypeOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listApiKeysPages: bindOperationPages(listApiKeysOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listApisPages: bindOperationPages(listApisOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listChannelNamespacesPages: bindOperationPages(
      listChannelNamespacesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDataSourcesPages: bindOperationPages(listDataSourcesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDomainNamesPages: bindOperationPages(listDomainNamesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listFunctionsPages: bindOperationPages(listFunctionsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGraphqlApisPages: bindOperationPages(listGraphqlApisOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResolversPages: bindOperationPages(listResolversOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResolversByFunctionPages: bindOperationPages(
      listResolversByFunctionOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSourceApiAssociationsPages: bindOperationPages(
      listSourceApiAssociationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTypesPages: bindOperationPages(listTypesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTypesByAssociationPages: bindOperationPages(
      listTypesByAssociationOperation,
    ),
  };
});
