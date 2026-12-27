import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsHttpBlobBody } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty, encodeToWithHeaders } from "effect/http-api/HttpApiSchema";
import { assign, pick, renameKeys } from "effect/Struct";
import {
  AccessDeniedException,
  ApiKeyLimitExceededException,
  ApiKeyValidityOutOfBoundsException,
  ApiLimitExceededException,
  AssociateApiRequest,
  AssociateApiResponseContent,
  AssociateMergedGraphqlApiRequest,
  AssociateMergedGraphqlApiResponseContent,
  AssociateSourceGraphqlApiRequest,
  AssociateSourceGraphqlApiResponseContent,
  BadRequestException,
  ConcurrentModificationException,
  ConflictException,
  CreateApiCacheRequest,
  CreateApiCacheResponseContent,
  CreateApiKeyRequest,
  CreateApiKeyResponseContent,
  CreateApiRequest,
  CreateApiResponseContent,
  CreateChannelNamespaceRequest,
  CreateChannelNamespaceResponseContent,
  CreateDataSourceRequest,
  CreateDataSourceResponseContent,
  CreateDomainNameRequest,
  CreateDomainNameResponseContent,
  CreateFunctionRequest,
  CreateFunctionResponseContent,
  CreateGraphqlApiRequest,
  CreateGraphqlApiResponseContent,
  CreateResolverRequest,
  CreateResolverResponseContent,
  CreateTypeRequest,
  CreateTypeResponseContent,
  DeleteApiCacheRequest,
  DeleteApiKeyRequest,
  DeleteApiRequest,
  DeleteChannelNamespaceRequest,
  DeleteDataSourceRequest,
  DeleteDomainNameRequest,
  DeleteFunctionRequest,
  DeleteGraphqlApiRequest,
  DeleteResolverRequest,
  DeleteTypeRequest,
  DisassociateApiRequest,
  DisassociateMergedGraphqlApiRequest,
  DisassociateMergedGraphqlApiResponseContent,
  DisassociateSourceGraphqlApiRequest,
  DisassociateSourceGraphqlApiResponseContent,
  EvaluateCodeRequest,
  EvaluateCodeResponseContent,
  EvaluateMappingTemplateRequest,
  EvaluateMappingTemplateResponseContent,
  FlushApiCacheRequest,
  GetApiAssociationRequest,
  GetApiAssociationResponseContent,
  GetApiCacheRequest,
  GetApiCacheResponseContent,
  GetApiRequest,
  GetApiResponseContent,
  GetChannelNamespaceRequest,
  GetChannelNamespaceResponseContent,
  GetDataSourceIntrospectionRequest,
  GetDataSourceIntrospectionResponseContent,
  GetDataSourceRequest,
  GetDataSourceResponseContent,
  GetDomainNameRequest,
  GetDomainNameResponseContent,
  GetFunctionRequest,
  GetFunctionResponseContent,
  GetGraphqlApiEnvironmentVariablesRequest,
  GetGraphqlApiEnvironmentVariablesResponseContent,
  GetGraphqlApiRequest,
  GetGraphqlApiResponseContent,
  GetIntrospectionSchemaRequest,
  GetIntrospectionSchemaResponse,
  GetResolverRequest,
  GetResolverResponseContent,
  GetSchemaCreationStatusRequest,
  GetSchemaCreationStatusResponseContent,
  GetSourceApiAssociationRequest,
  GetSourceApiAssociationResponseContent,
  GetTypeRequest,
  GetTypeResponseContent,
  GraphQLSchemaException,
  InternalFailureException,
  LimitExceededException,
  ListApiKeysRequest,
  ListApiKeysResponseContent,
  ListApisRequest,
  ListApisResponseContent,
  ListChannelNamespacesRequest,
  ListChannelNamespacesResponseContent,
  ListDataSourcesRequest,
  ListDataSourcesResponseContent,
  ListDomainNamesRequest,
  ListDomainNamesResponseContent,
  ListFunctionsRequest,
  ListFunctionsResponseContent,
  ListGraphqlApisRequest,
  ListGraphqlApisResponseContent,
  ListResolversByFunctionRequest,
  ListResolversByFunctionResponseContent,
  ListResolversRequest,
  ListResolversResponseContent,
  ListSourceApiAssociationsRequest,
  ListSourceApiAssociationsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListTypesByAssociationRequest,
  ListTypesByAssociationResponseContent,
  ListTypesRequest,
  ListTypesResponseContent,
  NotFoundException,
  PutGraphqlApiEnvironmentVariablesRequest,
  PutGraphqlApiEnvironmentVariablesResponseContent,
  ServiceQuotaExceededException,
  StartDataSourceIntrospectionRequest,
  StartDataSourceIntrospectionResponseContent,
  StartSchemaCreationRequest,
  StartSchemaCreationResponseContent,
  StartSchemaMergeRequest,
  StartSchemaMergeResponseContent,
  TagResourceRequest,
  UnauthorizedException,
  UntagResourceRequest,
  UpdateApiCacheRequest,
  UpdateApiCacheResponseContent,
  UpdateApiKeyRequest,
  UpdateApiKeyResponseContent,
  UpdateApiRequest,
  UpdateApiResponseContent,
  UpdateChannelNamespaceRequest,
  UpdateChannelNamespaceResponseContent,
  UpdateDataSourceRequest,
  UpdateDataSourceResponseContent,
  UpdateDomainNameRequest,
  UpdateDomainNameResponseContent,
  UpdateFunctionRequest,
  UpdateFunctionResponseContent,
  UpdateGraphqlApiRequest,
  UpdateGraphqlApiResponseContent,
  UpdateResolverRequest,
  UpdateResolverResponseContent,
  UpdateSourceApiAssociationRequest,
  UpdateSourceApiAssociationResponseContent,
  UpdateTypeRequest,
  UpdateTypeResponseContent,
} from "./schemas.js";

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
  schema: AccessDeniedException,
};

const appSyncErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: BadRequestException,
};

const appSyncErrorInternalFailureException = {
  name: "InternalFailureException",
  retryable: null,
  schema: InternalFailureException,
};

const appSyncErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: NotFoundException,
};

const appSyncErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: ConcurrentModificationException,
};

const appSyncErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const appSyncErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: UnauthorizedException,
};

const appSyncErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const appSyncErrorApiKeyLimitExceededException = {
  name: "ApiKeyLimitExceededException",
  retryable: null,
  schema: ApiKeyLimitExceededException,
};

const appSyncErrorApiKeyValidityOutOfBoundsException = {
  name: "ApiKeyValidityOutOfBoundsException",
  retryable: null,
  schema: ApiKeyValidityOutOfBoundsException,
};

const appSyncErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const appSyncErrorApiLimitExceededException = {
  name: "ApiLimitExceededException",
  retryable: null,
  schema: ApiLimitExceededException,
};

const appSyncErrorGraphQLSchemaException = {
  name: "GraphQLSchemaException",
  retryable: null,
  schema: GraphQLSchemaException,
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
      params: AssociateApiRequest.mapFields(pick(["domainName"])),
      payload: AssociateApiRequest.mapFields(pick(["apiId"])),
    },
    input: AssociateApiRequest,
    output: AssociateApiResponseContent,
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
      params: AssociateMergedGraphqlApiRequest.mapFields(
        pick(["sourceApiIdentifier"]),
      ),
      payload: AssociateMergedGraphqlApiRequest.mapFields(
        pick([
          "mergedApiIdentifier",
          "sourceApiAssociationConfig",
          "description",
        ]),
      ),
    },
    input: AssociateMergedGraphqlApiRequest,
    output: AssociateMergedGraphqlApiResponseContent,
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
      params: AssociateSourceGraphqlApiRequest.mapFields(
        pick(["mergedApiIdentifier"]),
      ),
      payload: AssociateSourceGraphqlApiRequest.mapFields(
        pick([
          "sourceApiAssociationConfig",
          "sourceApiIdentifier",
          "description",
        ]),
      ),
    },
    input: AssociateSourceGraphqlApiRequest,
    output: AssociateSourceGraphqlApiResponseContent,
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
      payload: CreateApiRequest.mapFields(
        pick(["eventConfig", "ownerContact", "name", "tags"]),
      ),
    },
    input: CreateApiRequest,
    output: CreateApiResponseContent,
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
      params: CreateApiCacheRequest.mapFields(pick(["apiId"])),
      payload: CreateApiCacheRequest.mapFields(
        pick([
          "apiCachingBehavior",
          "atRestEncryptionEnabled",
          "healthMetricsConfig",
          "transitEncryptionEnabled",
          "type",
          "ttl",
        ]),
      ),
    },
    input: CreateApiCacheRequest,
    output: CreateApiCacheResponseContent,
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
      params: CreateApiKeyRequest.mapFields(pick(["apiId"])),
      payload: CreateApiKeyRequest.mapFields(pick(["expires", "description"])),
    },
    input: CreateApiKeyRequest,
    output: CreateApiKeyResponseContent,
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
      params: CreateChannelNamespaceRequest.mapFields(pick(["apiId"])),
      payload: CreateChannelNamespaceRequest.mapFields(
        pick([
          "codeHandlers",
          "publishAuthModes",
          "handlerConfigs",
          "subscribeAuthModes",
          "name",
          "tags",
        ]),
      ),
    },
    input: CreateChannelNamespaceRequest,
    output: CreateChannelNamespaceResponseContent,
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
      params: CreateDataSourceRequest.mapFields(pick(["apiId"])),
      payload: CreateDataSourceRequest.mapFields(
        pick([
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
    input: CreateDataSourceRequest,
    output: CreateDataSourceResponseContent,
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
      payload: CreateDomainNameRequest.mapFields(
        pick(["certificateArn", "domainName", "description", "tags"]),
      ),
    },
    input: CreateDomainNameRequest,
    output: CreateDomainNameResponseContent,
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
      params: CreateFunctionRequest.mapFields(pick(["apiId"])),
      payload: CreateFunctionRequest.mapFields(
        pick([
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
    input: CreateFunctionRequest,
    output: CreateFunctionResponseContent,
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
      payload: CreateGraphqlApiRequest.mapFields(
        pick([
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
    input: CreateGraphqlApiRequest,
    output: CreateGraphqlApiResponseContent,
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
      params: CreateResolverRequest.mapFields(pick(["typeName", "apiId"])),
      payload: CreateResolverRequest.mapFields(
        pick([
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
    input: CreateResolverRequest,
    output: CreateResolverResponseContent,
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
      params: CreateTypeRequest.mapFields(pick(["apiId"])),
      payload: CreateTypeRequest.mapFields(pick(["format", "definition"])),
    },
    input: CreateTypeRequest,
    output: CreateTypeResponseContent,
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
      params: DeleteApiRequest.mapFields(pick(["apiId"])),
    },
    input: DeleteApiRequest,
    output: Empty(200),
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
      params: DeleteApiCacheRequest.mapFields(pick(["apiId"])),
    },
    input: DeleteApiCacheRequest,
    output: Empty(200),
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
      params: DeleteApiKeyRequest.mapFields(pick(["id", "apiId"])),
    },
    input: DeleteApiKeyRequest,
    output: Empty(200),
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
      params: DeleteChannelNamespaceRequest.mapFields(pick(["name", "apiId"])),
    },
    input: DeleteChannelNamespaceRequest,
    output: Empty(200),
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
      params: DeleteDataSourceRequest.mapFields(pick(["name", "apiId"])),
    },
    input: DeleteDataSourceRequest,
    output: Empty(200),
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
      params: DeleteDomainNameRequest.mapFields(pick(["domainName"])),
    },
    input: DeleteDomainNameRequest,
    output: Empty(200),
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
      params: DeleteFunctionRequest.mapFields(pick(["functionId", "apiId"])),
    },
    input: DeleteFunctionRequest,
    output: Empty(200),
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
      params: DeleteGraphqlApiRequest.mapFields(pick(["apiId"])),
    },
    input: DeleteGraphqlApiRequest,
    output: Empty(200),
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
      params: DeleteResolverRequest.mapFields(
        pick(["fieldName", "typeName", "apiId"]),
      ),
    },
    input: DeleteResolverRequest,
    output: Empty(200),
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
      params: DeleteTypeRequest.mapFields(pick(["typeName", "apiId"])),
    },
    input: DeleteTypeRequest,
    output: Empty(200),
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
      params: DisassociateApiRequest.mapFields(pick(["domainName"])),
    },
    input: DisassociateApiRequest,
    output: Empty(200),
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
      params: DisassociateMergedGraphqlApiRequest.mapFields(
        pick(["sourceApiIdentifier", "associationId"]),
      ),
    },
    input: DisassociateMergedGraphqlApiRequest,
    output: DisassociateMergedGraphqlApiResponseContent,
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
      params: DisassociateSourceGraphqlApiRequest.mapFields(
        pick(["mergedApiIdentifier", "associationId"]),
      ),
    },
    input: DisassociateSourceGraphqlApiRequest,
    output: DisassociateSourceGraphqlApiResponseContent,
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
      payload: EvaluateCodeRequest.mapFields(
        pick(["code", "function", "context", "runtime"]),
      ),
    },
    input: EvaluateCodeRequest,
    output: EvaluateCodeResponseContent,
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
      payload: EvaluateMappingTemplateRequest.mapFields(
        pick(["template", "context"]),
      ),
    },
    input: EvaluateMappingTemplateRequest,
    output: EvaluateMappingTemplateResponseContent,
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
      params: FlushApiCacheRequest.mapFields(pick(["apiId"])),
    },
    input: FlushApiCacheRequest,
    output: Empty(200),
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
      params: GetApiRequest.mapFields(pick(["apiId"])),
    },
    input: GetApiRequest,
    output: GetApiResponseContent,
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
      params: GetApiAssociationRequest.mapFields(pick(["domainName"])),
    },
    input: GetApiAssociationRequest,
    output: GetApiAssociationResponseContent,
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
      params: GetApiCacheRequest.mapFields(pick(["apiId"])),
    },
    input: GetApiCacheRequest,
    output: GetApiCacheResponseContent,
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
      params: GetChannelNamespaceRequest.mapFields(pick(["name", "apiId"])),
    },
    input: GetChannelNamespaceRequest,
    output: GetChannelNamespaceResponseContent,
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
      params: GetDataSourceRequest.mapFields(pick(["name", "apiId"])),
    },
    input: GetDataSourceRequest,
    output: GetDataSourceResponseContent,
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
      params: GetDataSourceIntrospectionRequest.mapFields(
        pick(["introspectionId"]),
      ),
      query: GetDataSourceIntrospectionRequest.mapFields(
        pick(["includeModelsSDL", "nextToken", "maxResults"]),
      ),
    },
    input: GetDataSourceIntrospectionRequest,
    output: GetDataSourceIntrospectionResponseContent,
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
      params: GetDomainNameRequest.mapFields(pick(["domainName"])),
    },
    input: GetDomainNameRequest,
    output: GetDomainNameResponseContent,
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
      params: GetFunctionRequest.mapFields(pick(["functionId", "apiId"])),
    },
    input: GetFunctionRequest,
    output: GetFunctionResponseContent,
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
      params: GetGraphqlApiRequest.mapFields(pick(["apiId"])),
    },
    input: GetGraphqlApiRequest,
    output: GetGraphqlApiResponseContent,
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
      params: GetGraphqlApiEnvironmentVariablesRequest.mapFields(
        pick(["apiId"]),
      ),
    },
    input: GetGraphqlApiEnvironmentVariablesRequest,
    output: GetGraphqlApiEnvironmentVariablesResponseContent,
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
      params: GetIntrospectionSchemaRequest.mapFields(pick(["apiId"])),
      query: GetIntrospectionSchemaRequest.mapFields(
        pick(["includeDirectives", "format"]),
      ),
    },
    input: GetIntrospectionSchemaRequest,
    output: GetIntrospectionSchemaResponse.pipe(
      encodeToWithHeaders(
        {
          body: awsHttpBlobBody("schema", "application/octet-stream"),
          headers: {},
        },
        {
          decode: (response) =>
            assign(response.body, renameKeys(response.headers, {})),
          encode: (value) => ({
            body: pick(value, ["schema"]),
            headers: renameKeys(value, {}),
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
      params: GetResolverRequest.mapFields(
        pick(["fieldName", "typeName", "apiId"]),
      ),
    },
    input: GetResolverRequest,
    output: GetResolverResponseContent,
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
      params: GetSchemaCreationStatusRequest.mapFields(pick(["apiId"])),
    },
    input: GetSchemaCreationStatusRequest,
    output: GetSchemaCreationStatusResponseContent,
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
      params: GetSourceApiAssociationRequest.mapFields(
        pick(["mergedApiIdentifier", "associationId"]),
      ),
    },
    input: GetSourceApiAssociationRequest,
    output: GetSourceApiAssociationResponseContent,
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
      params: GetTypeRequest.mapFields(pick(["typeName", "apiId"])),
      query: GetTypeRequest.mapFields(pick(["format"])),
    },
    input: GetTypeRequest,
    output: GetTypeResponseContent,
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
      params: ListApiKeysRequest.mapFields(pick(["apiId"])),
      query: ListApiKeysRequest.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListApiKeysRequest,
    output: ListApiKeysResponseContent,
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
      query: ListApisRequest.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListApisRequest,
    output: ListApisResponseContent,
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
      params: ListChannelNamespacesRequest.mapFields(pick(["apiId"])),
      query: ListChannelNamespacesRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListChannelNamespacesRequest,
    output: ListChannelNamespacesResponseContent,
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
      params: ListDataSourcesRequest.mapFields(pick(["apiId"])),
      query: ListDataSourcesRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListDataSourcesRequest,
    output: ListDataSourcesResponseContent,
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
      query: ListDomainNamesRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListDomainNamesRequest,
    output: ListDomainNamesResponseContent,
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
      params: ListFunctionsRequest.mapFields(pick(["apiId"])),
      query: ListFunctionsRequest.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListFunctionsRequest,
    output: ListFunctionsResponseContent,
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
      query: ListGraphqlApisRequest.mapFields(
        pick(["owner", "nextToken", "maxResults", "apiType"]),
      ),
    },
    input: ListGraphqlApisRequest,
    output: ListGraphqlApisResponseContent,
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
      params: ListResolversRequest.mapFields(pick(["typeName", "apiId"])),
      query: ListResolversRequest.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListResolversRequest,
    output: ListResolversResponseContent,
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
      params: ListResolversByFunctionRequest.mapFields(
        pick(["functionId", "apiId"]),
      ),
      query: ListResolversByFunctionRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListResolversByFunctionRequest,
    output: ListResolversByFunctionResponseContent,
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
      params: ListSourceApiAssociationsRequest.mapFields(pick(["apiId"])),
      query: ListSourceApiAssociationsRequest.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListSourceApiAssociationsRequest,
    output: ListSourceApiAssociationsResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      params: ListTypesRequest.mapFields(pick(["apiId"])),
      query: ListTypesRequest.mapFields(
        pick(["nextToken", "maxResults", "format"]),
      ),
    },
    input: ListTypesRequest,
    output: ListTypesResponseContent,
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
      params: ListTypesByAssociationRequest.mapFields(
        pick(["mergedApiIdentifier", "associationId"]),
      ),
      query: ListTypesByAssociationRequest.mapFields(
        pick(["nextToken", "maxResults", "format"]),
      ),
    },
    input: ListTypesByAssociationRequest,
    output: ListTypesByAssociationResponseContent,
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
      params: PutGraphqlApiEnvironmentVariablesRequest.mapFields(
        pick(["apiId"]),
      ),
      payload: PutGraphqlApiEnvironmentVariablesRequest.mapFields(
        pick(["environmentVariables"]),
      ),
    },
    input: PutGraphqlApiEnvironmentVariablesRequest,
    output: PutGraphqlApiEnvironmentVariablesResponseContent,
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
      payload: StartDataSourceIntrospectionRequest.mapFields(
        pick(["rdsDataApiConfig"]),
      ),
    },
    input: StartDataSourceIntrospectionRequest,
    output: StartDataSourceIntrospectionResponseContent,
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
      params: StartSchemaCreationRequest.mapFields(pick(["apiId"])),
      payload: StartSchemaCreationRequest.mapFields(pick(["definition"])),
    },
    input: StartSchemaCreationRequest,
    output: StartSchemaCreationResponseContent,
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
      params: StartSchemaMergeRequest.mapFields(
        pick(["mergedApiIdentifier", "associationId"]),
      ),
    },
    input: StartSchemaMergeRequest,
    output: StartSchemaMergeResponseContent,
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
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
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
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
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
      params: UpdateApiRequest.mapFields(pick(["apiId"])),
      payload: UpdateApiRequest.mapFields(
        pick(["eventConfig", "ownerContact", "name"]),
      ),
    },
    input: UpdateApiRequest,
    output: UpdateApiResponseContent,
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
      params: UpdateApiCacheRequest.mapFields(pick(["apiId"])),
      payload: UpdateApiCacheRequest.mapFields(
        pick(["apiCachingBehavior", "healthMetricsConfig", "type", "ttl"]),
      ),
    },
    input: UpdateApiCacheRequest,
    output: UpdateApiCacheResponseContent,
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
      params: UpdateApiKeyRequest.mapFields(pick(["id", "apiId"])),
      payload: UpdateApiKeyRequest.mapFields(pick(["expires", "description"])),
    },
    input: UpdateApiKeyRequest,
    output: UpdateApiKeyResponseContent,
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
      params: UpdateChannelNamespaceRequest.mapFields(pick(["name", "apiId"])),
      payload: UpdateChannelNamespaceRequest.mapFields(
        pick([
          "codeHandlers",
          "publishAuthModes",
          "handlerConfigs",
          "subscribeAuthModes",
        ]),
      ),
    },
    input: UpdateChannelNamespaceRequest,
    output: UpdateChannelNamespaceResponseContent,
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
      params: UpdateDataSourceRequest.mapFields(pick(["name", "apiId"])),
      payload: UpdateDataSourceRequest.mapFields(
        pick([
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
    input: UpdateDataSourceRequest,
    output: UpdateDataSourceResponseContent,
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
      params: UpdateDomainNameRequest.mapFields(pick(["domainName"])),
      payload: UpdateDomainNameRequest.mapFields(pick(["description"])),
    },
    input: UpdateDomainNameRequest,
    output: UpdateDomainNameResponseContent,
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
      params: UpdateFunctionRequest.mapFields(pick(["functionId", "apiId"])),
      payload: UpdateFunctionRequest.mapFields(
        pick([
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
    input: UpdateFunctionRequest,
    output: UpdateFunctionResponseContent,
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
      params: UpdateGraphqlApiRequest.mapFields(pick(["apiId"])),
      payload: UpdateGraphqlApiRequest.mapFields(
        pick([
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
    input: UpdateGraphqlApiRequest,
    output: UpdateGraphqlApiResponseContent,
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
      params: UpdateResolverRequest.mapFields(
        pick(["fieldName", "typeName", "apiId"]),
      ),
      payload: UpdateResolverRequest.mapFields(
        pick([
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
    input: UpdateResolverRequest,
    output: UpdateResolverResponseContent,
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
      params: UpdateSourceApiAssociationRequest.mapFields(
        pick(["mergedApiIdentifier", "associationId"]),
      ),
      payload: UpdateSourceApiAssociationRequest.mapFields(
        pick(["sourceApiAssociationConfig", "description"]),
      ),
    },
    input: UpdateSourceApiAssociationRequest,
    output: UpdateSourceApiAssociationResponseContent,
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
      params: UpdateTypeRequest.mapFields(pick(["typeName", "apiId"])),
      payload: UpdateTypeRequest.mapFields(pick(["format", "definition"])),
    },
    input: UpdateTypeRequest,
    output: UpdateTypeResponseContent,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(associateApiOperation()),
  );

/** Creates an association between a Merged API and source API using the source API's identifier. */
export const makeAssociateMergedGraphqlApi = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(associateMergedGraphqlApiOperation()),
  );

/** Creates an association between a Merged API and source API using the Merged API's identifier. */
export const makeAssociateSourceGraphqlApi = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(associateSourceGraphqlApiOperation()),
  );

/** Creates an Api object. Use this operation to create an AppSync API with your preferred configuration, such as an Event API that provides real-time message publishing and message subscriptions over WebSockets. */
export const makeCreateApi = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(createApiOperation()),
  );

/** Creates a cache for the GraphQL API. */
export const makeCreateApiCache = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(createApiCacheOperation()),
  );

/** Creates a unique key that you can distribute to clients who invoke your API. */
export const makeCreateApiKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(createApiKeyOperation()),
  );

/** Creates a ChannelNamespace for an Api. */
export const makeCreateChannelNamespace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(createChannelNamespaceOperation()),
  );

/** Creates a DataSource object. */
export const makeCreateDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(createDataSourceOperation()),
  );

/** Creates a custom DomainName object. */
export const makeCreateDomainName = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(createDomainNameOperation()),
  );

/** Creates a Function object. */
export const makeCreateFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(createFunctionOperation()),
  );

/** Creates a GraphqlApi object. */
export const makeCreateGraphqlApi = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(createGraphqlApiOperation()),
  );

/** Creates a Resolver object. */
export const makeCreateResolver = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(createResolverOperation()),
  );

/** Creates a Type object. */
export const makeCreateType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(createTypeOperation()),
  );

/** Deletes an Api object Success means AWS accepted the request. */
export const makeDeleteApi = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(deleteApiOperation()),
  );

/** Deletes an ApiCache object. Success means AWS accepted the request. */
export const makeDeleteApiCache = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(deleteApiCacheOperation()),
  );

/** Deletes an API key. Success means AWS accepted the request. */
export const makeDeleteApiKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(deleteApiKeyOperation()),
  );

/** Deletes a ChannelNamespace. Success means AWS accepted the request. */
export const makeDeleteChannelNamespace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(deleteChannelNamespaceOperation()),
  );

/** Deletes a DataSource object. Success means AWS accepted the request. */
export const makeDeleteDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(deleteDataSourceOperation()),
  );

/** Deletes a custom DomainName object. Success means AWS accepted the request. */
export const makeDeleteDomainName = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(deleteDomainNameOperation()),
  );

/** Deletes a Function. Success means AWS accepted the request. */
export const makeDeleteFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(deleteFunctionOperation()),
  );

/** Deletes a GraphqlApi object. Success means AWS accepted the request. */
export const makeDeleteGraphqlApi = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(deleteGraphqlApiOperation()),
  );

/** Deletes a Resolver object. Success means AWS accepted the request. */
export const makeDeleteResolver = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(deleteResolverOperation()),
  );

/** Deletes a Type object. Success means AWS accepted the request. */
export const makeDeleteType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(deleteTypeOperation()),
  );

/** Removes an ApiAssociation object from a custom domain. Success means AWS accepted the request. */
export const makeDisassociateApi = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(disassociateApiOperation()),
  );

/** Deletes an association between a Merged API and source API using the source API's identifier and the association ID. */
export const makeDisassociateMergedGraphqlApi = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(disassociateMergedGraphqlApiOperation()),
  );

/** Deletes an association between a Merged API and source API using the Merged API's identifier and the association ID. */
export const makeDisassociateSourceGraphqlApi = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(disassociateSourceGraphqlApiOperation()),
  );

/** Evaluates the given code and returns the response. The code definition requirements depend on the specified runtime. For APPSYNC_JS runtimes, the code defines the request and response functions. The request function takes the incoming request after a GraphQL operation is parsed and converts it into a request configuration for the selected data source operation. The response function interprets responses from the data source and maps it to the shape of the GraphQL field output type. */
export const makeEvaluateCode = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(evaluateCodeOperation()),
  );

/** Evaluates a given template and returns the response. The mapping template can be a request or response template. */
export const makeEvaluateMappingTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(evaluateMappingTemplateOperation()),
  );

/** Flushes an ApiCache object. Success means AWS accepted the request. */
export const makeFlushApiCache = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(flushApiCacheOperation()),
  );

/** Retrieves an Api object. */
export const makeGetApi = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(getApiOperation()),
  );

/** Retrieves an ApiAssociation object. */
export const makeGetApiAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(getApiAssociationOperation()),
  );

/** Retrieves an ApiCache object. */
export const makeGetApiCache = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(getApiCacheOperation()),
  );

/** Retrieves the channel namespace for a specified Api. */
export const makeGetChannelNamespace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(getChannelNamespaceOperation()),
  );

/** Retrieves a DataSource object. */
export const makeGetDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(getDataSourceOperation()),
  );

/** Retrieves the record of an existing introspection. If the retrieval is successful, the result of the instrospection will also be returned. If the retrieval fails the operation, an error message will be returned instead. */
export const makeGetDataSourceIntrospection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(getDataSourceIntrospectionOperation()),
  );

/** Retrieves a custom DomainName object. */
export const makeGetDomainName = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(getDomainNameOperation()),
  );

/** Get a Function. */
export const makeGetFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(getFunctionOperation()),
  );

/** Retrieves a GraphqlApi object. */
export const makeGetGraphqlApi = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(getGraphqlApiOperation()),
  );

/** Retrieves the list of environmental variable key-value pairs associated with an API by its ID value. */
export const makeGetGraphqlApiEnvironmentVariables = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(
      getGraphqlApiEnvironmentVariablesOperation(),
    ),
  );

/** Retrieves the introspection schema for a GraphQL API. */
export const makeGetIntrospectionSchema = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(getIntrospectionSchemaOperation()),
  );

/** Retrieves a Resolver object. */
export const makeGetResolver = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(getResolverOperation()),
  );

/** Retrieves the current status of a schema creation operation. */
export const makeGetSchemaCreationStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(getSchemaCreationStatusOperation()),
  );

/** Retrieves a SourceApiAssociation object. */
export const makeGetSourceApiAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(getSourceApiAssociationOperation()),
  );

/** Retrieves a Type object. */
export const makeGetType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(getTypeOperation()),
  );

/** Lists the API keys for a given API. This call returns one page. Use listApiKeysPages to read subsequent pages. */
export const makeListApiKeys = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(listApiKeysOperation()),
  );

/** Lists the APIs in your AppSync account. This call returns one page. Use listApisPages to read subsequent pages. */
export const makeListApis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(listApisOperation()),
  );

/** Lists the channel namespaces for a specified Api. This call returns one page. Use listChannelNamespacesPages to read subsequent pages. */
export const makeListChannelNamespaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(listChannelNamespacesOperation()),
  );

/** Lists the data sources for a given API. This call returns one page. Use listDataSourcesPages to read subsequent pages. */
export const makeListDataSources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(listDataSourcesOperation()),
  );

/** Lists multiple custom domain names. This call returns one page. Use listDomainNamesPages to read subsequent pages. */
export const makeListDomainNames = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(listDomainNamesOperation()),
  );

/** List multiple functions. This call returns one page. Use listFunctionsPages to read subsequent pages. */
export const makeListFunctions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(listFunctionsOperation()),
  );

/** Lists your GraphQL APIs. This call returns one page. Use listGraphqlApisPages to read subsequent pages. */
export const makeListGraphqlApis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(listGraphqlApisOperation()),
  );

/** Lists the resolvers for a given API and type. This call returns one page. Use listResolversPages to read subsequent pages. */
export const makeListResolvers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(listResolversOperation()),
  );

/** List the resolvers that are associated with a specific function. This call returns one page. Use listResolversByFunctionPages to read subsequent pages. */
export const makeListResolversByFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(listResolversByFunctionOperation()),
  );

/** Lists the SourceApiAssociationSummary data. This call returns one page. Use listSourceApiAssociationsPages to read subsequent pages. */
export const makeListSourceApiAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(listSourceApiAssociationsOperation()),
  );

/** Lists the tags for a resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(listTagsForResourceOperation()),
  );

/** Lists the types for a given API. This call returns one page. Use listTypesPages to read subsequent pages. */
export const makeListTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(listTypesOperation()),
  );

/** Lists Type objects by the source API association ID. This call returns one page. Use listTypesByAssociationPages to read subsequent pages. */
export const makeListTypesByAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(listTypesByAssociationOperation()),
  );

/** Creates a list of environmental variables in an API by its ID value. */
export const makePutGraphqlApiEnvironmentVariables = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(
      putGraphqlApiEnvironmentVariablesOperation(),
    ),
  );

/** Creates a new introspection. Returns the introspectionId of the new introspection after its creation. */
export const makeStartDataSourceIntrospection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(startDataSourceIntrospectionOperation()),
  );

/** Adds a new schema to your GraphQL API. */
export const makeStartSchemaCreation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(startSchemaCreationOperation()),
  );

/** Initiates a merge operation. Returns a status that shows the result of the merge operation. */
export const makeStartSchemaMerge = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(startSchemaMergeOperation()),
  );

/** Tags a resource with user-supplied tags. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(tagResourceOperation()),
  );

/** Untags a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(untagResourceOperation()),
  );

/** Updates an Api. */
export const makeUpdateApi = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(updateApiOperation()),
  );

/** Updates the cache for the GraphQL API. */
export const makeUpdateApiCache = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(updateApiCacheOperation()),
  );

/** Updates an API key. You can update the key as long as it's not deleted. */
export const makeUpdateApiKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(updateApiKeyOperation()),
  );

/** Updates a ChannelNamespace associated with an Api. */
export const makeUpdateChannelNamespace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(updateChannelNamespaceOperation()),
  );

/** Updates a DataSource object. */
export const makeUpdateDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(updateDataSourceOperation()),
  );

/** Updates a custom DomainName object. */
export const makeUpdateDomainName = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(updateDomainNameOperation()),
  );

/** Updates a Function object. */
export const makeUpdateFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(updateFunctionOperation()),
  );

/** Updates a GraphqlApi object. */
export const makeUpdateGraphqlApi = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(updateGraphqlApiOperation()),
  );

/** Updates a Resolver object. */
export const makeUpdateResolver = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(updateResolverOperation()),
  );

/** Updates some of the configuration choices of a particular source API association. */
export const makeUpdateSourceApiAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(updateSourceApiAssociationOperation()),
  );

/** Updates a Type object. */
export const makeUpdateType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appSyncService)(updateTypeOperation()),
  );

/** The makeAppSyncClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAppSyncClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
    evaluateMappingTemplate: bindOperation(evaluateMappingTemplateOperation()),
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
    getSchemaCreationStatus: bindOperation(getSchemaCreationStatusOperation()),
    /** Retrieves a SourceApiAssociation object. */
    getSourceApiAssociation: bindOperation(getSourceApiAssociationOperation()),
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
});
