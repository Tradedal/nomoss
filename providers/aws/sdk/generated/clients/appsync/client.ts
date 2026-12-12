import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import { awsHttpBlobBody } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as FxStruct from "effect/Struct";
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

const appSyncErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas.AccessDeniedException,
};

const appSyncErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas.BadRequestException,
};

const appSyncErrorInternalFailureException = {
  name: "InternalFailureException",
  retryable: null,
  schema: Schemas.InternalFailureException,
};

const appSyncErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas.NotFoundException,
};

const appSyncErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: Schemas.ConcurrentModificationException,
};

const appSyncErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas.LimitExceededException,
};

const appSyncErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: Schemas.UnauthorizedException,
};

const appSyncErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas.ServiceQuotaExceededException,
};

const appSyncErrorApiKeyLimitExceededException = {
  name: "ApiKeyLimitExceededException",
  retryable: null,
  schema: Schemas.ApiKeyLimitExceededException,
};

const appSyncErrorApiKeyValidityOutOfBoundsException = {
  name: "ApiKeyValidityOutOfBoundsException",
  retryable: null,
  schema: Schemas.ApiKeyValidityOutOfBoundsException,
};

const appSyncErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas.ConflictException,
};

const appSyncErrorApiLimitExceededException = {
  name: "ApiLimitExceededException",
  retryable: null,
  schema: Schemas.ApiLimitExceededException,
};

const appSyncErrorGraphQLSchemaException = {
  name: "GraphQLSchemaException",
  retryable: null,
  schema: Schemas.GraphQLSchemaException,
};

const associateApiOperation = () =>
  ({
    name: "AssociateApi",
    method: "POST",
    path: "/v1/domainnames/:domainName/apiassociation",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.AssociateApiRequest.mapFields(
        FxStruct.pick(["domainName"]),
      ),
      payload: Schemas.AssociateApiRequest.mapFields(FxStruct.pick(["apiId"])),
    },
    input: Schemas.AssociateApiRequest,
    output: Schemas.AssociateApiResponseContent,
    errors: [
      appSyncErrorAccessDeniedException,
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
    ],
  }) as const;

const associateMergedGraphqlApiOperation = () =>
  ({
    name: "AssociateMergedGraphqlApi",
    method: "POST",
    path: "/v1/sourceApis/:sourceApiIdentifier/mergedApiAssociations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.AssociateMergedGraphqlApiRequest.mapFields(
        FxStruct.pick(["sourceApiIdentifier"]),
      ),
      payload: Schemas.AssociateMergedGraphqlApiRequest.mapFields(
        FxStruct.pick([
          "mergedApiIdentifier",
          "sourceApiAssociationConfig",
          "description",
        ]),
      ),
    },
    input: Schemas.AssociateMergedGraphqlApiRequest,
    output: Schemas.AssociateMergedGraphqlApiResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorLimitExceededException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const associateSourceGraphqlApiOperation = () =>
  ({
    name: "AssociateSourceGraphqlApi",
    method: "POST",
    path: "/v1/mergedApis/:mergedApiIdentifier/sourceApiAssociations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.AssociateSourceGraphqlApiRequest.mapFields(
        FxStruct.pick(["mergedApiIdentifier"]),
      ),
      payload: Schemas.AssociateSourceGraphqlApiRequest.mapFields(
        FxStruct.pick([
          "sourceApiAssociationConfig",
          "sourceApiIdentifier",
          "description",
        ]),
      ),
    },
    input: Schemas.AssociateSourceGraphqlApiRequest,
    output: Schemas.AssociateSourceGraphqlApiResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorLimitExceededException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const createApiOperation = () =>
  ({
    name: "CreateApi",
    method: "POST",
    path: "/v2/apis",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.CreateApiRequest.mapFields(
        FxStruct.pick(["eventConfig", "ownerContact", "name", "tags"]),
      ),
    },
    input: Schemas.CreateApiRequest,
    output: Schemas.CreateApiResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorServiceQuotaExceededException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const createApiCacheOperation = () =>
  ({
    name: "CreateApiCache",
    method: "POST",
    path: "/v1/apis/:apiId/ApiCaches",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.CreateApiCacheRequest.mapFields(FxStruct.pick(["apiId"])),
      payload: Schemas.CreateApiCacheRequest.mapFields(
        FxStruct.pick([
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
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const createApiKeyOperation = () =>
  ({
    name: "CreateApiKey",
    method: "POST",
    path: "/v1/apis/:apiId/apikeys",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.CreateApiKeyRequest.mapFields(FxStruct.pick(["apiId"])),
      payload: Schemas.CreateApiKeyRequest.mapFields(
        FxStruct.pick(["expires", "description"]),
      ),
    },
    input: Schemas.CreateApiKeyRequest,
    output: Schemas.CreateApiKeyResponseContent,
    errors: [
      appSyncErrorApiKeyLimitExceededException,
      appSyncErrorApiKeyValidityOutOfBoundsException,
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
      appSyncErrorLimitExceededException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const createChannelNamespaceOperation = () =>
  ({
    name: "CreateChannelNamespace",
    method: "POST",
    path: "/v2/apis/:apiId/channelNamespaces",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.CreateChannelNamespaceRequest.mapFields(
        FxStruct.pick(["apiId"]),
      ),
      payload: Schemas.CreateChannelNamespaceRequest.mapFields(
        FxStruct.pick([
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
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorConflictException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorServiceQuotaExceededException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const createDataSourceOperation = () =>
  ({
    name: "CreateDataSource",
    method: "POST",
    path: "/v1/apis/:apiId/datasources",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.CreateDataSourceRequest.mapFields(
        FxStruct.pick(["apiId"]),
      ),
      payload: Schemas.CreateDataSourceRequest.mapFields(
        FxStruct.pick([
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
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const createDomainNameOperation = () =>
  ({
    name: "CreateDomainName",
    method: "POST",
    path: "/v1/domainnames",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.CreateDomainNameRequest.mapFields(
        FxStruct.pick(["certificateArn", "domainName", "description", "tags"]),
      ),
    },
    input: Schemas.CreateDomainNameRequest,
    output: Schemas.CreateDomainNameResponseContent,
    errors: [
      appSyncErrorAccessDeniedException,
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
    ],
  }) as const;

const createFunctionOperation = () =>
  ({
    name: "CreateFunction",
    method: "POST",
    path: "/v1/apis/:apiId/functions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.CreateFunctionRequest.mapFields(FxStruct.pick(["apiId"])),
      payload: Schemas.CreateFunctionRequest.mapFields(
        FxStruct.pick([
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
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const createGraphqlApiOperation = () =>
  ({
    name: "CreateGraphqlApi",
    method: "POST",
    path: "/v1/apis",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.CreateGraphqlApiRequest.mapFields(
        FxStruct.pick([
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
      appSyncErrorApiLimitExceededException,
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorLimitExceededException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const createResolverOperation = () =>
  ({
    name: "CreateResolver",
    method: "POST",
    path: "/v1/apis/:apiId/types/:typeName/resolvers",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.CreateResolverRequest.mapFields(
        FxStruct.pick(["typeName", "apiId"]),
      ),
      payload: Schemas.CreateResolverRequest.mapFields(
        FxStruct.pick([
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
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const createTypeOperation = () =>
  ({
    name: "CreateType",
    method: "POST",
    path: "/v1/apis/:apiId/types",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.CreateTypeRequest.mapFields(FxStruct.pick(["apiId"])),
      payload: Schemas.CreateTypeRequest.mapFields(
        FxStruct.pick(["format", "definition"]),
      ),
    },
    input: Schemas.CreateTypeRequest,
    output: Schemas.CreateTypeResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const deleteApiOperation = () =>
  ({
    name: "DeleteApi",
    method: "DELETE",
    path: "/v2/apis/:apiId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DeleteApiRequest.mapFields(FxStruct.pick(["apiId"])),
    },
    input: Schemas.DeleteApiRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      appSyncErrorAccessDeniedException,
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const deleteApiCacheOperation = () =>
  ({
    name: "DeleteApiCache",
    method: "DELETE",
    path: "/v1/apis/:apiId/ApiCaches",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DeleteApiCacheRequest.mapFields(FxStruct.pick(["apiId"])),
    },
    input: Schemas.DeleteApiCacheRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const deleteApiKeyOperation = () =>
  ({
    name: "DeleteApiKey",
    method: "DELETE",
    path: "/v1/apis/:apiId/apikeys/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DeleteApiKeyRequest.mapFields(
        FxStruct.pick(["id", "apiId"]),
      ),
    },
    input: Schemas.DeleteApiKeyRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const deleteChannelNamespaceOperation = () =>
  ({
    name: "DeleteChannelNamespace",
    method: "DELETE",
    path: "/v2/apis/:apiId/channelNamespaces/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DeleteChannelNamespaceRequest.mapFields(
        FxStruct.pick(["name", "apiId"]),
      ),
    },
    input: Schemas.DeleteChannelNamespaceRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      appSyncErrorAccessDeniedException,
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const deleteDataSourceOperation = () =>
  ({
    name: "DeleteDataSource",
    method: "DELETE",
    path: "/v1/apis/:apiId/datasources/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DeleteDataSourceRequest.mapFields(
        FxStruct.pick(["name", "apiId"]),
      ),
    },
    input: Schemas.DeleteDataSourceRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const deleteDomainNameOperation = () =>
  ({
    name: "DeleteDomainName",
    method: "DELETE",
    path: "/v1/domainnames/:domainName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DeleteDomainNameRequest.mapFields(
        FxStruct.pick(["domainName"]),
      ),
    },
    input: Schemas.DeleteDomainNameRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      appSyncErrorAccessDeniedException,
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
    ],
  }) as const;

const deleteFunctionOperation = () =>
  ({
    name: "DeleteFunction",
    method: "DELETE",
    path: "/v1/apis/:apiId/functions/:functionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DeleteFunctionRequest.mapFields(
        FxStruct.pick(["functionId", "apiId"]),
      ),
    },
    input: Schemas.DeleteFunctionRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const deleteGraphqlApiOperation = () =>
  ({
    name: "DeleteGraphqlApi",
    method: "DELETE",
    path: "/v1/apis/:apiId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DeleteGraphqlApiRequest.mapFields(
        FxStruct.pick(["apiId"]),
      ),
    },
    input: Schemas.DeleteGraphqlApiRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      appSyncErrorAccessDeniedException,
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const deleteResolverOperation = () =>
  ({
    name: "DeleteResolver",
    method: "DELETE",
    path: "/v1/apis/:apiId/types/:typeName/resolvers/:fieldName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DeleteResolverRequest.mapFields(
        FxStruct.pick(["fieldName", "typeName", "apiId"]),
      ),
    },
    input: Schemas.DeleteResolverRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const deleteTypeOperation = () =>
  ({
    name: "DeleteType",
    method: "DELETE",
    path: "/v1/apis/:apiId/types/:typeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DeleteTypeRequest.mapFields(
        FxStruct.pick(["typeName", "apiId"]),
      ),
    },
    input: Schemas.DeleteTypeRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const disassociateApiOperation = () =>
  ({
    name: "DisassociateApi",
    method: "DELETE",
    path: "/v1/domainnames/:domainName/apiassociation",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DisassociateApiRequest.mapFields(
        FxStruct.pick(["domainName"]),
      ),
    },
    input: Schemas.DisassociateApiRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      appSyncErrorAccessDeniedException,
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
    ],
  }) as const;

const disassociateMergedGraphqlApiOperation = () =>
  ({
    name: "DisassociateMergedGraphqlApi",
    method: "DELETE",
    path: "/v1/sourceApis/:sourceApiIdentifier/mergedApiAssociations/:associationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DisassociateMergedGraphqlApiRequest.mapFields(
        FxStruct.pick(["sourceApiIdentifier", "associationId"]),
      ),
    },
    input: Schemas.DisassociateMergedGraphqlApiRequest,
    output: Schemas.DisassociateMergedGraphqlApiResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const disassociateSourceGraphqlApiOperation = () =>
  ({
    name: "DisassociateSourceGraphqlApi",
    method: "DELETE",
    path: "/v1/mergedApis/:mergedApiIdentifier/sourceApiAssociations/:associationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.DisassociateSourceGraphqlApiRequest.mapFields(
        FxStruct.pick(["mergedApiIdentifier", "associationId"]),
      ),
    },
    input: Schemas.DisassociateSourceGraphqlApiRequest,
    output: Schemas.DisassociateSourceGraphqlApiResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const evaluateCodeOperation = () =>
  ({
    name: "EvaluateCode",
    method: "POST",
    path: "/v1/dataplane-evaluatecode",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.EvaluateCodeRequest.mapFields(
        FxStruct.pick(["code", "function", "context", "runtime"]),
      ),
    },
    input: Schemas.EvaluateCodeRequest,
    output: Schemas.EvaluateCodeResponseContent,
    errors: [
      appSyncErrorAccessDeniedException,
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
    ],
  }) as const;

const evaluateMappingTemplateOperation = () =>
  ({
    name: "EvaluateMappingTemplate",
    method: "POST",
    path: "/v1/dataplane-evaluatetemplate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.EvaluateMappingTemplateRequest.mapFields(
        FxStruct.pick(["template", "context"]),
      ),
    },
    input: Schemas.EvaluateMappingTemplateRequest,
    output: Schemas.EvaluateMappingTemplateResponseContent,
    errors: [
      appSyncErrorAccessDeniedException,
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
    ],
  }) as const;

const flushApiCacheOperation = () =>
  ({
    name: "FlushApiCache",
    method: "DELETE",
    path: "/v1/apis/:apiId/FlushCache",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.FlushApiCacheRequest.mapFields(FxStruct.pick(["apiId"])),
    },
    input: Schemas.FlushApiCacheRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const getApiOperation = () =>
  ({
    name: "GetApi",
    method: "GET",
    path: "/v2/apis/:apiId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetApiRequest.mapFields(FxStruct.pick(["apiId"])),
    },
    input: Schemas.GetApiRequest,
    output: Schemas.GetApiResponseContent,
    errors: [
      appSyncErrorAccessDeniedException,
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const getApiAssociationOperation = () =>
  ({
    name: "GetApiAssociation",
    method: "GET",
    path: "/v1/domainnames/:domainName/apiassociation",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetApiAssociationRequest.mapFields(
        FxStruct.pick(["domainName"]),
      ),
    },
    input: Schemas.GetApiAssociationRequest,
    output: Schemas.GetApiAssociationResponseContent,
    errors: [
      appSyncErrorAccessDeniedException,
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
    ],
  }) as const;

const getApiCacheOperation = () =>
  ({
    name: "GetApiCache",
    method: "GET",
    path: "/v1/apis/:apiId/ApiCaches",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetApiCacheRequest.mapFields(FxStruct.pick(["apiId"])),
    },
    input: Schemas.GetApiCacheRequest,
    output: Schemas.GetApiCacheResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const getChannelNamespaceOperation = () =>
  ({
    name: "GetChannelNamespace",
    method: "GET",
    path: "/v2/apis/:apiId/channelNamespaces/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetChannelNamespaceRequest.mapFields(
        FxStruct.pick(["name", "apiId"]),
      ),
    },
    input: Schemas.GetChannelNamespaceRequest,
    output: Schemas.GetChannelNamespaceResponseContent,
    errors: [
      appSyncErrorAccessDeniedException,
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const getDataSourceOperation = () =>
  ({
    name: "GetDataSource",
    method: "GET",
    path: "/v1/apis/:apiId/datasources/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetDataSourceRequest.mapFields(
        FxStruct.pick(["name", "apiId"]),
      ),
    },
    input: Schemas.GetDataSourceRequest,
    output: Schemas.GetDataSourceResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const getDataSourceIntrospectionOperation = () =>
  ({
    name: "GetDataSourceIntrospection",
    method: "GET",
    path: "/v1/datasources/introspections/:introspectionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetDataSourceIntrospectionRequest.mapFields(
        FxStruct.pick(["introspectionId"]),
      ),
      query: Schemas.GetDataSourceIntrospectionRequest.mapFields(
        FxStruct.pick(["includeModelsSDL", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas.GetDataSourceIntrospectionRequest,
    output: Schemas.GetDataSourceIntrospectionResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
    ],
  }) as const;

const getDomainNameOperation = () =>
  ({
    name: "GetDomainName",
    method: "GET",
    path: "/v1/domainnames/:domainName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetDomainNameRequest.mapFields(
        FxStruct.pick(["domainName"]),
      ),
    },
    input: Schemas.GetDomainNameRequest,
    output: Schemas.GetDomainNameResponseContent,
    errors: [
      appSyncErrorAccessDeniedException,
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
    ],
  }) as const;

const getFunctionOperation = () =>
  ({
    name: "GetFunction",
    method: "GET",
    path: "/v1/apis/:apiId/functions/:functionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetFunctionRequest.mapFields(
        FxStruct.pick(["functionId", "apiId"]),
      ),
    },
    input: Schemas.GetFunctionRequest,
    output: Schemas.GetFunctionResponseContent,
    errors: [
      appSyncErrorConcurrentModificationException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const getGraphqlApiOperation = () =>
  ({
    name: "GetGraphqlApi",
    method: "GET",
    path: "/v1/apis/:apiId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetGraphqlApiRequest.mapFields(FxStruct.pick(["apiId"])),
    },
    input: Schemas.GetGraphqlApiRequest,
    output: Schemas.GetGraphqlApiResponseContent,
    errors: [
      appSyncErrorAccessDeniedException,
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const getGraphqlApiEnvironmentVariablesOperation = () =>
  ({
    name: "GetGraphqlApiEnvironmentVariables",
    method: "GET",
    path: "/v1/apis/:apiId/environmentVariables",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetGraphqlApiEnvironmentVariablesRequest.mapFields(
        FxStruct.pick(["apiId"]),
      ),
    },
    input: Schemas.GetGraphqlApiEnvironmentVariablesRequest,
    output: Schemas.GetGraphqlApiEnvironmentVariablesResponseContent,
    errors: [
      appSyncErrorAccessDeniedException,
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const getIntrospectionSchemaOperation = () =>
  ({
    name: "GetIntrospectionSchema",
    method: "GET",
    path: "/v1/apis/:apiId/schema",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetIntrospectionSchemaRequest.mapFields(
        FxStruct.pick(["apiId"]),
      ),
      query: Schemas.GetIntrospectionSchemaRequest.mapFields(
        FxStruct.pick(["includeDirectives", "format"]),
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
            FxStruct.assign(
              response.body,
              FxStruct.renameKeys(response.headers, {}),
            ),
          encode: (value) => ({
            body: FxStruct.pick(value, ["schema"]),
            headers: FxStruct.renameKeys(value, {}),
          }),
        },
      ),
    ),
    errors: [
      appSyncErrorGraphQLSchemaException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const getResolverOperation = () =>
  ({
    name: "GetResolver",
    method: "GET",
    path: "/v1/apis/:apiId/types/:typeName/resolvers/:fieldName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetResolverRequest.mapFields(
        FxStruct.pick(["fieldName", "typeName", "apiId"]),
      ),
    },
    input: Schemas.GetResolverRequest,
    output: Schemas.GetResolverResponseContent,
    errors: [
      appSyncErrorConcurrentModificationException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const getSchemaCreationStatusOperation = () =>
  ({
    name: "GetSchemaCreationStatus",
    method: "GET",
    path: "/v1/apis/:apiId/schemacreation",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetSchemaCreationStatusRequest.mapFields(
        FxStruct.pick(["apiId"]),
      ),
    },
    input: Schemas.GetSchemaCreationStatusRequest,
    output: Schemas.GetSchemaCreationStatusResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const getSourceApiAssociationOperation = () =>
  ({
    name: "GetSourceApiAssociation",
    method: "GET",
    path: "/v1/mergedApis/:mergedApiIdentifier/sourceApiAssociations/:associationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetSourceApiAssociationRequest.mapFields(
        FxStruct.pick(["mergedApiIdentifier", "associationId"]),
      ),
    },
    input: Schemas.GetSourceApiAssociationRequest,
    output: Schemas.GetSourceApiAssociationResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const getTypeOperation = () =>
  ({
    name: "GetType",
    method: "GET",
    path: "/v1/apis/:apiId/types/:typeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.GetTypeRequest.mapFields(
        FxStruct.pick(["typeName", "apiId"]),
      ),
      query: Schemas.GetTypeRequest.mapFields(FxStruct.pick(["format"])),
    },
    input: Schemas.GetTypeRequest,
    output: Schemas.GetTypeResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const listApiKeysOperation = () =>
  ({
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
      params: Schemas.ListApiKeysRequest.mapFields(FxStruct.pick(["apiId"])),
      query: Schemas.ListApiKeysRequest.mapFields(
        FxStruct.pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas.ListApiKeysRequest,
    output: Schemas.ListApiKeysResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const listApisOperation = () =>
  ({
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
        FxStruct.pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas.ListApisRequest,
    output: Schemas.ListApisResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const listChannelNamespacesOperation = () =>
  ({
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
        FxStruct.pick(["apiId"]),
      ),
      query: Schemas.ListChannelNamespacesRequest.mapFields(
        FxStruct.pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas.ListChannelNamespacesRequest,
    output: Schemas.ListChannelNamespacesResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const listDataSourcesOperation = () =>
  ({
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
      params: Schemas.ListDataSourcesRequest.mapFields(
        FxStruct.pick(["apiId"]),
      ),
      query: Schemas.ListDataSourcesRequest.mapFields(
        FxStruct.pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas.ListDataSourcesRequest,
    output: Schemas.ListDataSourcesResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const listDomainNamesOperation = () =>
  ({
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
        FxStruct.pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas.ListDomainNamesRequest,
    output: Schemas.ListDomainNamesResponseContent,
    errors: [
      appSyncErrorAccessDeniedException,
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
    ],
  }) as const;

const listFunctionsOperation = () =>
  ({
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
      params: Schemas.ListFunctionsRequest.mapFields(FxStruct.pick(["apiId"])),
      query: Schemas.ListFunctionsRequest.mapFields(
        FxStruct.pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas.ListFunctionsRequest,
    output: Schemas.ListFunctionsResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const listGraphqlApisOperation = () =>
  ({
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
        FxStruct.pick(["owner", "nextToken", "maxResults", "apiType"]),
      ),
    },
    input: Schemas.ListGraphqlApisRequest,
    output: Schemas.ListGraphqlApisResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const listResolversOperation = () =>
  ({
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
        FxStruct.pick(["typeName", "apiId"]),
      ),
      query: Schemas.ListResolversRequest.mapFields(
        FxStruct.pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas.ListResolversRequest,
    output: Schemas.ListResolversResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const listResolversByFunctionOperation = () =>
  ({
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
        FxStruct.pick(["functionId", "apiId"]),
      ),
      query: Schemas.ListResolversByFunctionRequest.mapFields(
        FxStruct.pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas.ListResolversByFunctionRequest,
    output: Schemas.ListResolversByFunctionResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const listSourceApiAssociationsOperation = () =>
  ({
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
        FxStruct.pick(["apiId"]),
      ),
      query: Schemas.ListSourceApiAssociationsRequest.mapFields(
        FxStruct.pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas.ListSourceApiAssociationsRequest,
    output: Schemas.ListSourceApiAssociationsResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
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
      params: Schemas.ListTagsForResourceRequest.mapFields(
        FxStruct.pick(["resourceArn"]),
      ),
    },
    input: Schemas.ListTagsForResourceRequest,
    output: Schemas.ListTagsForResourceResponseContent,
    errors: [
      appSyncErrorAccessDeniedException,
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
      appSyncErrorLimitExceededException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const listTypesOperation = () =>
  ({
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
      params: Schemas.ListTypesRequest.mapFields(FxStruct.pick(["apiId"])),
      query: Schemas.ListTypesRequest.mapFields(
        FxStruct.pick(["nextToken", "maxResults", "format"]),
      ),
    },
    input: Schemas.ListTypesRequest,
    output: Schemas.ListTypesResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const listTypesByAssociationOperation = () =>
  ({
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
        FxStruct.pick(["mergedApiIdentifier", "associationId"]),
      ),
      query: Schemas.ListTypesByAssociationRequest.mapFields(
        FxStruct.pick(["nextToken", "maxResults", "format"]),
      ),
    },
    input: Schemas.ListTypesByAssociationRequest,
    output: Schemas.ListTypesByAssociationResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const putGraphqlApiEnvironmentVariablesOperation = () =>
  ({
    name: "PutGraphqlApiEnvironmentVariables",
    method: "PUT",
    path: "/v1/apis/:apiId/environmentVariables",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.PutGraphqlApiEnvironmentVariablesRequest.mapFields(
        FxStruct.pick(["apiId"]),
      ),
      payload: Schemas.PutGraphqlApiEnvironmentVariablesRequest.mapFields(
        FxStruct.pick(["environmentVariables"]),
      ),
    },
    input: Schemas.PutGraphqlApiEnvironmentVariablesRequest,
    output: Schemas.PutGraphqlApiEnvironmentVariablesResponseContent,
    errors: [
      appSyncErrorAccessDeniedException,
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const startDataSourceIntrospectionOperation = () =>
  ({
    name: "StartDataSourceIntrospection",
    method: "POST",
    path: "/v1/datasources/introspections",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas.StartDataSourceIntrospectionRequest.mapFields(
        FxStruct.pick(["rdsDataApiConfig"]),
      ),
    },
    input: Schemas.StartDataSourceIntrospectionRequest,
    output: Schemas.StartDataSourceIntrospectionResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const startSchemaCreationOperation = () =>
  ({
    name: "StartSchemaCreation",
    method: "POST",
    path: "/v1/apis/:apiId/schemacreation",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.StartSchemaCreationRequest.mapFields(
        FxStruct.pick(["apiId"]),
      ),
      payload: Schemas.StartSchemaCreationRequest.mapFields(
        FxStruct.pick(["definition"]),
      ),
    },
    input: Schemas.StartSchemaCreationRequest,
    output: Schemas.StartSchemaCreationResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const startSchemaMergeOperation = () =>
  ({
    name: "StartSchemaMerge",
    method: "POST",
    path: "/v1/mergedApis/:mergedApiIdentifier/sourceApiAssociations/:associationId/merge",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.StartSchemaMergeRequest.mapFields(
        FxStruct.pick(["mergedApiIdentifier", "associationId"]),
      ),
    },
    input: Schemas.StartSchemaMergeRequest,
    output: Schemas.StartSchemaMergeResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/v1/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.TagResourceRequest.mapFields(
        FxStruct.pick(["resourceArn"]),
      ),
      payload: Schemas.TagResourceRequest.mapFields(FxStruct.pick(["tags"])),
    },
    input: Schemas.TagResourceRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      appSyncErrorAccessDeniedException,
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
      appSyncErrorLimitExceededException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/v1/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UntagResourceRequest.mapFields(
        FxStruct.pick(["resourceArn"]),
      ),
      query: Schemas.UntagResourceRequest.mapFields(FxStruct.pick(["tagKeys"])),
    },
    input: Schemas.UntagResourceRequest,
    output: HttpApiSchema.Empty(200),
    errors: [
      appSyncErrorAccessDeniedException,
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
      appSyncErrorLimitExceededException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const updateApiOperation = () =>
  ({
    name: "UpdateApi",
    method: "POST",
    path: "/v2/apis/:apiId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateApiRequest.mapFields(FxStruct.pick(["apiId"])),
      payload: Schemas.UpdateApiRequest.mapFields(
        FxStruct.pick(["eventConfig", "ownerContact", "name"]),
      ),
    },
    input: Schemas.UpdateApiRequest,
    output: Schemas.UpdateApiResponseContent,
    errors: [
      appSyncErrorAccessDeniedException,
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const updateApiCacheOperation = () =>
  ({
    name: "UpdateApiCache",
    method: "POST",
    path: "/v1/apis/:apiId/ApiCaches/update",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateApiCacheRequest.mapFields(FxStruct.pick(["apiId"])),
      payload: Schemas.UpdateApiCacheRequest.mapFields(
        FxStruct.pick([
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
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const updateApiKeyOperation = () =>
  ({
    name: "UpdateApiKey",
    method: "POST",
    path: "/v1/apis/:apiId/apikeys/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateApiKeyRequest.mapFields(
        FxStruct.pick(["id", "apiId"]),
      ),
      payload: Schemas.UpdateApiKeyRequest.mapFields(
        FxStruct.pick(["expires", "description"]),
      ),
    },
    input: Schemas.UpdateApiKeyRequest,
    output: Schemas.UpdateApiKeyResponseContent,
    errors: [
      appSyncErrorApiKeyValidityOutOfBoundsException,
      appSyncErrorBadRequestException,
      appSyncErrorInternalFailureException,
      appSyncErrorLimitExceededException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const updateChannelNamespaceOperation = () =>
  ({
    name: "UpdateChannelNamespace",
    method: "POST",
    path: "/v2/apis/:apiId/channelNamespaces/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateChannelNamespaceRequest.mapFields(
        FxStruct.pick(["name", "apiId"]),
      ),
      payload: Schemas.UpdateChannelNamespaceRequest.mapFields(
        FxStruct.pick([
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
      appSyncErrorAccessDeniedException,
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const updateDataSourceOperation = () =>
  ({
    name: "UpdateDataSource",
    method: "POST",
    path: "/v1/apis/:apiId/datasources/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateDataSourceRequest.mapFields(
        FxStruct.pick(["name", "apiId"]),
      ),
      payload: Schemas.UpdateDataSourceRequest.mapFields(
        FxStruct.pick([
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
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const updateDomainNameOperation = () =>
  ({
    name: "UpdateDomainName",
    method: "POST",
    path: "/v1/domainnames/:domainName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateDomainNameRequest.mapFields(
        FxStruct.pick(["domainName"]),
      ),
      payload: Schemas.UpdateDomainNameRequest.mapFields(
        FxStruct.pick(["description"]),
      ),
    },
    input: Schemas.UpdateDomainNameRequest,
    output: Schemas.UpdateDomainNameResponseContent,
    errors: [
      appSyncErrorAccessDeniedException,
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
    ],
  }) as const;

const updateFunctionOperation = () =>
  ({
    name: "UpdateFunction",
    method: "POST",
    path: "/v1/apis/:apiId/functions/:functionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateFunctionRequest.mapFields(
        FxStruct.pick(["functionId", "apiId"]),
      ),
      payload: Schemas.UpdateFunctionRequest.mapFields(
        FxStruct.pick([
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
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const updateGraphqlApiOperation = () =>
  ({
    name: "UpdateGraphqlApi",
    method: "POST",
    path: "/v1/apis/:apiId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateGraphqlApiRequest.mapFields(
        FxStruct.pick(["apiId"]),
      ),
      payload: Schemas.UpdateGraphqlApiRequest.mapFields(
        FxStruct.pick([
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
      appSyncErrorAccessDeniedException,
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const updateResolverOperation = () =>
  ({
    name: "UpdateResolver",
    method: "POST",
    path: "/v1/apis/:apiId/types/:typeName/resolvers/:fieldName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateResolverRequest.mapFields(
        FxStruct.pick(["fieldName", "typeName", "apiId"]),
      ),
      payload: Schemas.UpdateResolverRequest.mapFields(
        FxStruct.pick([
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
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const updateSourceApiAssociationOperation = () =>
  ({
    name: "UpdateSourceApiAssociation",
    method: "POST",
    path: "/v1/mergedApis/:mergedApiIdentifier/sourceApiAssociations/:associationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateSourceApiAssociationRequest.mapFields(
        FxStruct.pick(["mergedApiIdentifier", "associationId"]),
      ),
      payload: Schemas.UpdateSourceApiAssociationRequest.mapFields(
        FxStruct.pick(["sourceApiAssociationConfig", "description"]),
      ),
    },
    input: Schemas.UpdateSourceApiAssociationRequest,
    output: Schemas.UpdateSourceApiAssociationResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

const updateTypeOperation = () =>
  ({
    name: "UpdateType",
    method: "POST",
    path: "/v1/apis/:apiId/types/:typeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas.UpdateTypeRequest.mapFields(
        FxStruct.pick(["typeName", "apiId"]),
      ),
      payload: Schemas.UpdateTypeRequest.mapFields(
        FxStruct.pick(["format", "definition"]),
      ),
    },
    input: Schemas.UpdateTypeRequest,
    output: Schemas.UpdateTypeResponseContent,
    errors: [
      appSyncErrorBadRequestException,
      appSyncErrorConcurrentModificationException,
      appSyncErrorInternalFailureException,
      appSyncErrorNotFoundException,
      appSyncErrorUnauthorizedException,
    ],
  }) as const;

/** Maps an endpoint to your custom domain. */
export const makeAssociateApi = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(associateApiOperation()),
  );

/** Creates an association between a Merged API and source API using the source API's identifier. */
export const makeAssociateMergedGraphqlApi = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(associateMergedGraphqlApiOperation()),
  );

/** Creates an association between a Merged API and source API using the Merged API's identifier. */
export const makeAssociateSourceGraphqlApi = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(associateSourceGraphqlApiOperation()),
  );

/** Creates an Api object. Use this operation to create an AppSync API with your preferred configuration, such as an Event API that provides real-time message publishing and message subscriptions over WebSockets. */
export const makeCreateApi = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(createApiOperation()),
  );

/** Creates a cache for the GraphQL API. */
export const makeCreateApiCache = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(createApiCacheOperation()),
  );

/** Creates a unique key that you can distribute to clients who invoke your API. */
export const makeCreateApiKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(createApiKeyOperation()),
  );

/** Creates a ChannelNamespace for an Api. */
export const makeCreateChannelNamespace = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(createChannelNamespaceOperation()),
  );

/** Creates a DataSource object. */
export const makeCreateDataSource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(createDataSourceOperation()),
  );

/** Creates a custom DomainName object. */
export const makeCreateDomainName = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(createDomainNameOperation()),
  );

/** Creates a Function object. */
export const makeCreateFunction = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(createFunctionOperation()),
  );

/** Creates a GraphqlApi object. */
export const makeCreateGraphqlApi = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(createGraphqlApiOperation()),
  );

/** Creates a Resolver object. */
export const makeCreateResolver = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(createResolverOperation()),
  );

/** Creates a Type object. */
export const makeCreateType = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(createTypeOperation()),
  );

/** Deletes an Api object Success means AWS accepted the request. */
export const makeDeleteApi = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(deleteApiOperation()),
  );

/** Deletes an ApiCache object. Success means AWS accepted the request. */
export const makeDeleteApiCache = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(deleteApiCacheOperation()),
  );

/** Deletes an API key. Success means AWS accepted the request. */
export const makeDeleteApiKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(deleteApiKeyOperation()),
  );

/** Deletes a ChannelNamespace. Success means AWS accepted the request. */
export const makeDeleteChannelNamespace = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(deleteChannelNamespaceOperation()),
  );

/** Deletes a DataSource object. Success means AWS accepted the request. */
export const makeDeleteDataSource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(deleteDataSourceOperation()),
  );

/** Deletes a custom DomainName object. Success means AWS accepted the request. */
export const makeDeleteDomainName = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(deleteDomainNameOperation()),
  );

/** Deletes a Function. Success means AWS accepted the request. */
export const makeDeleteFunction = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(deleteFunctionOperation()),
  );

/** Deletes a GraphqlApi object. Success means AWS accepted the request. */
export const makeDeleteGraphqlApi = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(deleteGraphqlApiOperation()),
  );

/** Deletes a Resolver object. Success means AWS accepted the request. */
export const makeDeleteResolver = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(deleteResolverOperation()),
  );

/** Deletes a Type object. Success means AWS accepted the request. */
export const makeDeleteType = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(deleteTypeOperation()),
  );

/** Removes an ApiAssociation object from a custom domain. Success means AWS accepted the request. */
export const makeDisassociateApi = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(disassociateApiOperation()),
  );

/** Deletes an association between a Merged API and source API using the source API's identifier and the association ID. */
export const makeDisassociateMergedGraphqlApi = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(disassociateMergedGraphqlApiOperation()),
  );

/** Deletes an association between a Merged API and source API using the Merged API's identifier and the association ID. */
export const makeDisassociateSourceGraphqlApi = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(disassociateSourceGraphqlApiOperation()),
  );

/** Evaluates the given code and returns the response. The code definition requirements depend on the specified runtime. For APPSYNC_JS runtimes, the code defines the request and response functions. The request function takes the incoming request after a GraphQL operation is parsed and converts it into a request configuration for the selected data source operation. The response function interprets responses from the data source and maps it to the shape of the GraphQL field output type. */
export const makeEvaluateCode = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(evaluateCodeOperation()),
  );

/** Evaluates a given template and returns the response. The mapping template can be a request or response template. */
export const makeEvaluateMappingTemplate = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(evaluateMappingTemplateOperation()),
  );

/** Flushes an ApiCache object. Success means AWS accepted the request. */
export const makeFlushApiCache = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(flushApiCacheOperation()),
  );

/** Retrieves an Api object. */
export const makeGetApi = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(getApiOperation()),
  );

/** Retrieves an ApiAssociation object. */
export const makeGetApiAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(getApiAssociationOperation()),
  );

/** Retrieves an ApiCache object. */
export const makeGetApiCache = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(getApiCacheOperation()),
  );

/** Retrieves the channel namespace for a specified Api. */
export const makeGetChannelNamespace = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(getChannelNamespaceOperation()),
  );

/** Retrieves a DataSource object. */
export const makeGetDataSource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(getDataSourceOperation()),
  );

/** Retrieves the record of an existing introspection. If the retrieval is successful, the result of the instrospection will also be returned. If the retrieval fails the operation, an error message will be returned instead. */
export const makeGetDataSourceIntrospection = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(getDataSourceIntrospectionOperation()),
  );

/** Retrieves a custom DomainName object. */
export const makeGetDomainName = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(getDomainNameOperation()),
  );

/** Get a Function. */
export const makeGetFunction = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(getFunctionOperation()),
  );

/** Retrieves a GraphqlApi object. */
export const makeGetGraphqlApi = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(getGraphqlApiOperation()),
  );

/** Retrieves the list of environmental variable key-value pairs associated with an API by its ID value. */
export const makeGetGraphqlApiEnvironmentVariables = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(
      getGraphqlApiEnvironmentVariablesOperation(),
    ),
  );

/** Retrieves the introspection schema for a GraphQL API. */
export const makeGetIntrospectionSchema = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(getIntrospectionSchemaOperation()),
  );

/** Retrieves a Resolver object. */
export const makeGetResolver = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(getResolverOperation()),
  );

/** Retrieves the current status of a schema creation operation. */
export const makeGetSchemaCreationStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(getSchemaCreationStatusOperation()),
  );

/** Retrieves a SourceApiAssociation object. */
export const makeGetSourceApiAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(getSourceApiAssociationOperation()),
  );

/** Retrieves a Type object. */
export const makeGetType = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(getTypeOperation()),
  );

/** Lists the API keys for a given API. This call returns one page. Use listApiKeysPages to read subsequent pages. */
export const makeListApiKeys = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(listApiKeysOperation()),
  );

/** Lists the APIs in your AppSync account. This call returns one page. Use listApisPages to read subsequent pages. */
export const makeListApis = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(listApisOperation()),
  );

/** Lists the channel namespaces for a specified Api. This call returns one page. Use listChannelNamespacesPages to read subsequent pages. */
export const makeListChannelNamespaces = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(listChannelNamespacesOperation()),
  );

/** Lists the data sources for a given API. This call returns one page. Use listDataSourcesPages to read subsequent pages. */
export const makeListDataSources = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(listDataSourcesOperation()),
  );

/** Lists multiple custom domain names. This call returns one page. Use listDomainNamesPages to read subsequent pages. */
export const makeListDomainNames = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(listDomainNamesOperation()),
  );

/** List multiple functions. This call returns one page. Use listFunctionsPages to read subsequent pages. */
export const makeListFunctions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(listFunctionsOperation()),
  );

/** Lists your GraphQL APIs. This call returns one page. Use listGraphqlApisPages to read subsequent pages. */
export const makeListGraphqlApis = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(listGraphqlApisOperation()),
  );

/** Lists the resolvers for a given API and type. This call returns one page. Use listResolversPages to read subsequent pages. */
export const makeListResolvers = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(listResolversOperation()),
  );

/** List the resolvers that are associated with a specific function. This call returns one page. Use listResolversByFunctionPages to read subsequent pages. */
export const makeListResolversByFunction = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(listResolversByFunctionOperation()),
  );

/** Lists the SourceApiAssociationSummary data. This call returns one page. Use listSourceApiAssociationsPages to read subsequent pages. */
export const makeListSourceApiAssociations = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(listSourceApiAssociationsOperation()),
  );

/** Lists the tags for a resource. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(listTagsForResourceOperation()),
  );

/** Lists the types for a given API. This call returns one page. Use listTypesPages to read subsequent pages. */
export const makeListTypes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(listTypesOperation()),
  );

/** Lists Type objects by the source API association ID. This call returns one page. Use listTypesByAssociationPages to read subsequent pages. */
export const makeListTypesByAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(listTypesByAssociationOperation()),
  );

/** Creates a list of environmental variables in an API by its ID value. */
export const makePutGraphqlApiEnvironmentVariables = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(
      putGraphqlApiEnvironmentVariablesOperation(),
    ),
  );

/** Creates a new introspection. Returns the introspectionId of the new introspection after its creation. */
export const makeStartDataSourceIntrospection = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(startDataSourceIntrospectionOperation()),
  );

/** Adds a new schema to your GraphQL API. */
export const makeStartSchemaCreation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(startSchemaCreationOperation()),
  );

/** Initiates a merge operation. Returns a status that shows the result of the merge operation. */
export const makeStartSchemaMerge = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(startSchemaMergeOperation()),
  );

/** Tags a resource with user-supplied tags. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(tagResourceOperation()),
  );

/** Untags a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(untagResourceOperation()),
  );

/** Updates an Api. */
export const makeUpdateApi = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(updateApiOperation()),
  );

/** Updates the cache for the GraphQL API. */
export const makeUpdateApiCache = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(updateApiCacheOperation()),
  );

/** Updates an API key. You can update the key as long as it's not deleted. */
export const makeUpdateApiKey = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(updateApiKeyOperation()),
  );

/** Updates a ChannelNamespace associated with an Api. */
export const makeUpdateChannelNamespace = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(updateChannelNamespaceOperation()),
  );

/** Updates a DataSource object. */
export const makeUpdateDataSource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(updateDataSourceOperation()),
  );

/** Updates a custom DomainName object. */
export const makeUpdateDomainName = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(updateDomainNameOperation()),
  );

/** Updates a Function object. */
export const makeUpdateFunction = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(updateFunctionOperation()),
  );

/** Updates a GraphqlApi object. */
export const makeUpdateGraphqlApi = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(updateGraphqlApiOperation()),
  );

/** Updates a Resolver object. */
export const makeUpdateResolver = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(updateResolverOperation()),
  );

/** Updates some of the configuration choices of a particular source API association. */
export const makeUpdateSourceApiAssociation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(updateSourceApiAssociationOperation()),
  );

/** Updates a Type object. */
export const makeUpdateType = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(appSyncService)(updateTypeOperation()),
  );

/** The makeAppSyncClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAppSyncClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(appSyncService);
    const bindOperationPages = aws.bindOperationPages(appSyncService);
    const listApiKeysOperationDefinition = listApiKeysOperation();
    const listApisOperationDefinition = listApisOperation();
    const listChannelNamespacesOperationDefinition =
      listChannelNamespacesOperation();
    const listDataSourcesOperationDefinition = listDataSourcesOperation();
    const listDomainNamesOperationDefinition = listDomainNamesOperation();
    const listFunctionsOperationDefinition = listFunctionsOperation();
    const listGraphqlApisOperationDefinition = listGraphqlApisOperation();
    const listResolversOperationDefinition = listResolversOperation();
    const listResolversByFunctionOperationDefinition =
      listResolversByFunctionOperation();
    const listSourceApiAssociationsOperationDefinition =
      listSourceApiAssociationsOperation();
    const listTypesOperationDefinition = listTypesOperation();
    const listTypesByAssociationOperationDefinition =
      listTypesByAssociationOperation();
    return {
      /** Maps an endpoint to your custom domain. */
      associateApi: bindOperation(associateApiOperation()),
      /** Creates an association between a Merged API and source API using the source API's identifier. */
      associateMergedGraphqlApi: bindOperation(
        associateMergedGraphqlApiOperation(),
      ),
      /** Creates an association between a Merged API and source API using the Merged API's identifier. */
      associateSourceGraphqlApi: bindOperation(
        associateSourceGraphqlApiOperation(),
      ),
      /** Creates an Api object. Use this operation to create an AppSync API with your preferred configuration, such as an Event API that provides real-time message publishing and message subscriptions over WebSockets. */
      createApi: bindOperation(createApiOperation()),
      /** Creates a cache for the GraphQL API. */
      createApiCache: bindOperation(createApiCacheOperation()),
      /** Creates a unique key that you can distribute to clients who invoke your API. */
      createApiKey: bindOperation(createApiKeyOperation()),
      /** Creates a ChannelNamespace for an Api. */
      createChannelNamespace: bindOperation(createChannelNamespaceOperation()),
      /** Creates a DataSource object. */
      createDataSource: bindOperation(createDataSourceOperation()),
      /** Creates a custom DomainName object. */
      createDomainName: bindOperation(createDomainNameOperation()),
      /** Creates a Function object. */
      createFunction: bindOperation(createFunctionOperation()),
      /** Creates a GraphqlApi object. */
      createGraphqlApi: bindOperation(createGraphqlApiOperation()),
      /** Creates a Resolver object. */
      createResolver: bindOperation(createResolverOperation()),
      /** Creates a Type object. */
      createType: bindOperation(createTypeOperation()),
      /** Deletes an Api object Success means AWS accepted the request. */
      deleteApi: bindOperation(deleteApiOperation()),
      /** Deletes an ApiCache object. Success means AWS accepted the request. */
      deleteApiCache: bindOperation(deleteApiCacheOperation()),
      /** Deletes an API key. Success means AWS accepted the request. */
      deleteApiKey: bindOperation(deleteApiKeyOperation()),
      /** Deletes a ChannelNamespace. Success means AWS accepted the request. */
      deleteChannelNamespace: bindOperation(deleteChannelNamespaceOperation()),
      /** Deletes a DataSource object. Success means AWS accepted the request. */
      deleteDataSource: bindOperation(deleteDataSourceOperation()),
      /** Deletes a custom DomainName object. Success means AWS accepted the request. */
      deleteDomainName: bindOperation(deleteDomainNameOperation()),
      /** Deletes a Function. Success means AWS accepted the request. */
      deleteFunction: bindOperation(deleteFunctionOperation()),
      /** Deletes a GraphqlApi object. Success means AWS accepted the request. */
      deleteGraphqlApi: bindOperation(deleteGraphqlApiOperation()),
      /** Deletes a Resolver object. Success means AWS accepted the request. */
      deleteResolver: bindOperation(deleteResolverOperation()),
      /** Deletes a Type object. Success means AWS accepted the request. */
      deleteType: bindOperation(deleteTypeOperation()),
      /** Removes an ApiAssociation object from a custom domain. Success means AWS accepted the request. */
      disassociateApi: bindOperation(disassociateApiOperation()),
      /** Deletes an association between a Merged API and source API using the source API's identifier and the association ID. */
      disassociateMergedGraphqlApi: bindOperation(
        disassociateMergedGraphqlApiOperation(),
      ),
      /** Deletes an association between a Merged API and source API using the Merged API's identifier and the association ID. */
      disassociateSourceGraphqlApi: bindOperation(
        disassociateSourceGraphqlApiOperation(),
      ),
      /** Evaluates the given code and returns the response. The code definition requirements depend on the specified runtime. For APPSYNC_JS runtimes, the code defines the request and response functions. The request function takes the incoming request after a GraphQL operation is parsed and converts it into a request configuration for the selected data source operation. The response function interprets responses from the data source and maps it to the shape of the GraphQL field output type. */
      evaluateCode: bindOperation(evaluateCodeOperation()),
      /** Evaluates a given template and returns the response. The mapping template can be a request or response template. */
      evaluateMappingTemplate: bindOperation(
        evaluateMappingTemplateOperation(),
      ),
      /** Flushes an ApiCache object. Success means AWS accepted the request. */
      flushApiCache: bindOperation(flushApiCacheOperation()),
      /** Retrieves an Api object. */
      getApi: bindOperation(getApiOperation()),
      /** Retrieves an ApiAssociation object. */
      getApiAssociation: bindOperation(getApiAssociationOperation()),
      /** Retrieves an ApiCache object. */
      getApiCache: bindOperation(getApiCacheOperation()),
      /** Retrieves the channel namespace for a specified Api. */
      getChannelNamespace: bindOperation(getChannelNamespaceOperation()),
      /** Retrieves a DataSource object. */
      getDataSource: bindOperation(getDataSourceOperation()),
      /** Retrieves the record of an existing introspection. If the retrieval is successful, the result of the instrospection will also be returned. If the retrieval fails the operation, an error message will be returned instead. */
      getDataSourceIntrospection: bindOperation(
        getDataSourceIntrospectionOperation(),
      ),
      /** Retrieves a custom DomainName object. */
      getDomainName: bindOperation(getDomainNameOperation()),
      /** Get a Function. */
      getFunction: bindOperation(getFunctionOperation()),
      /** Retrieves a GraphqlApi object. */
      getGraphqlApi: bindOperation(getGraphqlApiOperation()),
      /** Retrieves the list of environmental variable key-value pairs associated with an API by its ID value. */
      getGraphqlApiEnvironmentVariables: bindOperation(
        getGraphqlApiEnvironmentVariablesOperation(),
      ),
      /** Retrieves the introspection schema for a GraphQL API. */
      getIntrospectionSchema: bindOperation(getIntrospectionSchemaOperation()),
      /** Retrieves a Resolver object. */
      getResolver: bindOperation(getResolverOperation()),
      /** Retrieves the current status of a schema creation operation. */
      getSchemaCreationStatus: bindOperation(
        getSchemaCreationStatusOperation(),
      ),
      /** Retrieves a SourceApiAssociation object. */
      getSourceApiAssociation: bindOperation(
        getSourceApiAssociationOperation(),
      ),
      /** Retrieves a Type object. */
      getType: bindOperation(getTypeOperation()),
      /** Lists the API keys for a given API. This call returns one page. Use listApiKeysPages to read subsequent pages. */
      listApiKeys: bindOperation(listApiKeysOperationDefinition),
      /** Lists the APIs in your AppSync account. This call returns one page. Use listApisPages to read subsequent pages. */
      listApis: bindOperation(listApisOperationDefinition),
      /** Lists the channel namespaces for a specified Api. This call returns one page. Use listChannelNamespacesPages to read subsequent pages. */
      listChannelNamespaces: bindOperation(
        listChannelNamespacesOperationDefinition,
      ),
      /** Lists the data sources for a given API. This call returns one page. Use listDataSourcesPages to read subsequent pages. */
      listDataSources: bindOperation(listDataSourcesOperationDefinition),
      /** Lists multiple custom domain names. This call returns one page. Use listDomainNamesPages to read subsequent pages. */
      listDomainNames: bindOperation(listDomainNamesOperationDefinition),
      /** List multiple functions. This call returns one page. Use listFunctionsPages to read subsequent pages. */
      listFunctions: bindOperation(listFunctionsOperationDefinition),
      /** Lists your GraphQL APIs. This call returns one page. Use listGraphqlApisPages to read subsequent pages. */
      listGraphqlApis: bindOperation(listGraphqlApisOperationDefinition),
      /** Lists the resolvers for a given API and type. This call returns one page. Use listResolversPages to read subsequent pages. */
      listResolvers: bindOperation(listResolversOperationDefinition),
      /** List the resolvers that are associated with a specific function. This call returns one page. Use listResolversByFunctionPages to read subsequent pages. */
      listResolversByFunction: bindOperation(
        listResolversByFunctionOperationDefinition,
      ),
      /** Lists the SourceApiAssociationSummary data. This call returns one page. Use listSourceApiAssociationsPages to read subsequent pages. */
      listSourceApiAssociations: bindOperation(
        listSourceApiAssociationsOperationDefinition,
      ),
      /** Lists the tags for a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists the types for a given API. This call returns one page. Use listTypesPages to read subsequent pages. */
      listTypes: bindOperation(listTypesOperationDefinition),
      /** Lists Type objects by the source API association ID. This call returns one page. Use listTypesByAssociationPages to read subsequent pages. */
      listTypesByAssociation: bindOperation(
        listTypesByAssociationOperationDefinition,
      ),
      /** Creates a list of environmental variables in an API by its ID value. */
      putGraphqlApiEnvironmentVariables: bindOperation(
        putGraphqlApiEnvironmentVariablesOperation(),
      ),
      /** Creates a new introspection. Returns the introspectionId of the new introspection after its creation. */
      startDataSourceIntrospection: bindOperation(
        startDataSourceIntrospectionOperation(),
      ),
      /** Adds a new schema to your GraphQL API. */
      startSchemaCreation: bindOperation(startSchemaCreationOperation()),
      /** Initiates a merge operation. Returns a status that shows the result of the merge operation. */
      startSchemaMerge: bindOperation(startSchemaMergeOperation()),
      /** Tags a resource with user-supplied tags. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Untags a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an Api. */
      updateApi: bindOperation(updateApiOperation()),
      /** Updates the cache for the GraphQL API. */
      updateApiCache: bindOperation(updateApiCacheOperation()),
      /** Updates an API key. You can update the key as long as it's not deleted. */
      updateApiKey: bindOperation(updateApiKeyOperation()),
      /** Updates a ChannelNamespace associated with an Api. */
      updateChannelNamespace: bindOperation(updateChannelNamespaceOperation()),
      /** Updates a DataSource object. */
      updateDataSource: bindOperation(updateDataSourceOperation()),
      /** Updates a custom DomainName object. */
      updateDomainName: bindOperation(updateDomainNameOperation()),
      /** Updates a Function object. */
      updateFunction: bindOperation(updateFunctionOperation()),
      /** Updates a GraphqlApi object. */
      updateGraphqlApi: bindOperation(updateGraphqlApiOperation()),
      /** Updates a Resolver object. */
      updateResolver: bindOperation(updateResolverOperation()),
      /** Updates some of the configuration choices of a particular source API association. */
      updateSourceApiAssociation: bindOperation(
        updateSourceApiAssociationOperation(),
      ),
      /** Updates a Type object. */
      updateType: bindOperation(updateTypeOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listApiKeysPages: bindOperationPages(listApiKeysOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listApisPages: bindOperationPages(listApisOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listChannelNamespacesPages: bindOperationPages(
        listChannelNamespacesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataSourcesPages: bindOperationPages(
        listDataSourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDomainNamesPages: bindOperationPages(
        listDomainNamesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFunctionsPages: bindOperationPages(listFunctionsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGraphqlApisPages: bindOperationPages(
        listGraphqlApisOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResolversPages: bindOperationPages(listResolversOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResolversByFunctionPages: bindOperationPages(
        listResolversByFunctionOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSourceApiAssociationsPages: bindOperationPages(
        listSourceApiAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTypesPages: bindOperationPages(listTypesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTypesByAssociationPages: bindOperationPages(
        listTypesByAssociationOperationDefinition,
      ),
    };
  },
);
