// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isPattern,
  isPropertyNames,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Uint8Array as Schema_Uint8Array,
  Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[1-5]\\d\\d$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([1-5]\\d\\d|\\*|\\s*)$", "u")),
);

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const ConflictException = BadRequestException;

export type ConflictException = typeof ConflictException.Type;

export const LimitExceededException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    retryAfterSeconds: optionalKey(optionalRestJsonMember(Schema_String)),
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type LimitExceededException = typeof LimitExceededException.Type;

export const NotFoundException = BadRequestException;

export type NotFoundException = typeof NotFoundException.Type;

export const TooManyRequestsException = LimitExceededException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const UnauthorizedException = BadRequestException;

export type UnauthorizedException = typeof UnauthorizedException.Type;

export const CreateBasePathMappingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainName: Schema_String,
      domainNameId: optionalKey(optionalRestJsonMember(Schema_String)),
      basePath: optionalKey(optionalRestJsonMember(Schema_String)),
      restApiId: Schema_String,
      stage: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateBasePathMappingRequest =
  typeof CreateBasePathMappingRequest.Type;

export const CreateBasePathMappingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      basePath: optionalKey(optionalRestJsonMember(Schema_String)),
      restApiId: optionalKey(optionalRestJsonMember(Schema_String)),
      stage: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateBasePathMappingResponseContent =
  typeof CreateBasePathMappingResponseContent.Type;

export const ServiceUnavailableException = LimitExceededException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const CreateDocumentationVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      restApiId: Schema_String,
      documentationVersion: Schema_String,
      stageName: optionalKey(optionalRestJsonMember(Schema_String)),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateDocumentationVersionRequest =
  typeof CreateDocumentationVersionRequest.Type;

export const CreateDocumentationVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      version: optionalKey(optionalRestJsonMember(Schema_String)),
      createdDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateDocumentationVersionResponseContent =
  typeof CreateDocumentationVersionResponseContent.Type;

export const CreateModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    name: Schema_String,
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    schema: optionalKey(optionalRestJsonMember(Schema_String)),
    contentType: Schema_String,
  }),
);

export type CreateModelRequest = typeof CreateModelRequest.Type;

export const CreateModelResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    schema: optionalKey(optionalRestJsonMember(Schema_String)),
    contentType: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateModelResponseContent = typeof CreateModelResponseContent.Type;

export const CreateRequestValidatorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      restApiId: Schema_String,
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      validateRequestBody: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      validateRequestParameters: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
);

export type CreateRequestValidatorRequest =
  typeof CreateRequestValidatorRequest.Type;

export const CreateRequestValidatorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      validateRequestBody: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      validateRequestParameters: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type CreateRequestValidatorResponseContent =
  typeof CreateRequestValidatorResponseContent.Type;

export const CreateResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    parentId: Schema_String,
    pathPart: Schema_String,
  }),
);

export type CreateResourceRequest = typeof CreateResourceRequest.Type;

export const CreateUsagePlanKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    usagePlanId: Schema_String,
    keyId: Schema_String,
    keyType: Schema_String,
  }),
);

export type CreateUsagePlanKeyRequest = typeof CreateUsagePlanKeyRequest.Type;

export const CreateUsagePlanKeyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      type: optionalKey(optionalRestJsonMember(Schema_String)),
      value: optionalKey(optionalRestJsonMember(Schema_String)),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateUsagePlanKeyResponseContent =
  typeof CreateUsagePlanKeyResponseContent.Type;

export const DeleteApiKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiKey: Schema_String,
  }),
);

export type DeleteApiKeyRequest = typeof DeleteApiKeyRequest.Type;

export const DeleteAuthorizerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    authorizerId: Schema_String,
  }),
);

export type DeleteAuthorizerRequest = typeof DeleteAuthorizerRequest.Type;

export const DeleteBasePathMappingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainName: Schema_String,
      domainNameId: optionalKey(optionalRestJsonMember(Schema_String)),
      basePath: Schema_String,
    }),
);

export type DeleteBasePathMappingRequest =
  typeof DeleteBasePathMappingRequest.Type;

export const DeleteClientCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clientCertificateId: Schema_String,
    }),
);

export type DeleteClientCertificateRequest =
  typeof DeleteClientCertificateRequest.Type;

export const DeleteDeploymentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    deploymentId: Schema_String,
  }),
);

export type DeleteDeploymentRequest = typeof DeleteDeploymentRequest.Type;

export const DeleteDocumentationPartRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      restApiId: Schema_String,
      documentationPartId: Schema_String,
    }),
);

export type DeleteDocumentationPartRequest =
  typeof DeleteDocumentationPartRequest.Type;

export const DeleteDocumentationVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      restApiId: Schema_String,
      documentationVersion: Schema_String,
    }),
  );

export type DeleteDocumentationVersionRequest =
  typeof DeleteDocumentationVersionRequest.Type;

export const DeleteDomainNameRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainName: Schema_String,
    domainNameId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DeleteDomainNameRequest = typeof DeleteDomainNameRequest.Type;

export const DeleteDomainNameAccessAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainNameAccessAssociationArn: Schema_String,
    }),
  );

export type DeleteDomainNameAccessAssociationRequest =
  typeof DeleteDomainNameAccessAssociationRequest.Type;

export const DeleteIntegrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    resourceId: Schema_String,
    httpMethod: Schema_String,
  }),
);

export type DeleteIntegrationRequest = typeof DeleteIntegrationRequest.Type;

export const DeleteIntegrationResponseRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      restApiId: Schema_String,
      resourceId: Schema_String,
      httpMethod: Schema_String,
      statusCode: Schema_String.check(schemaPattern),
    }),
  );

export type DeleteIntegrationResponseRequest =
  typeof DeleteIntegrationResponseRequest.Type;

export const DeleteMethodRequest = DeleteIntegrationRequest;

export type DeleteMethodRequest = typeof DeleteMethodRequest.Type;

export const DeleteMethodResponseRequest = DeleteIntegrationResponseRequest;

export type DeleteMethodResponseRequest =
  typeof DeleteMethodResponseRequest.Type;

export const DeleteModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    modelName: Schema_String,
  }),
);

export type DeleteModelRequest = typeof DeleteModelRequest.Type;

export const DeleteRequestValidatorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      restApiId: Schema_String,
      requestValidatorId: Schema_String,
    }),
);

export type DeleteRequestValidatorRequest =
  typeof DeleteRequestValidatorRequest.Type;

export const DeleteResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    resourceId: Schema_String,
  }),
);

export type DeleteResourceRequest = typeof DeleteResourceRequest.Type;

export const DeleteRestApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
  }),
);

export type DeleteRestApiRequest = typeof DeleteRestApiRequest.Type;

export const DeleteStageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    stageName: Schema_String,
  }),
);

export type DeleteStageRequest = typeof DeleteStageRequest.Type;

export const DeleteUsagePlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    usagePlanId: Schema_String,
  }),
);

export type DeleteUsagePlanRequest = typeof DeleteUsagePlanRequest.Type;

export const DeleteUsagePlanKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    usagePlanId: Schema_String,
    keyId: Schema_String,
  }),
);

export type DeleteUsagePlanKeyRequest = typeof DeleteUsagePlanKeyRequest.Type;

export const DeleteVpcLinkRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vpcLinkId: Schema_String,
  }),
);

export type DeleteVpcLinkRequest = typeof DeleteVpcLinkRequest.Type;

export const FlushStageAuthorizersCacheRequest = DeleteStageRequest;

export type FlushStageAuthorizersCacheRequest =
  typeof FlushStageAuthorizersCacheRequest.Type;

export const FlushStageCacheRequest = DeleteStageRequest;

export type FlushStageCacheRequest = typeof FlushStageCacheRequest.Type;

export const GetAccountRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type GetAccountRequest = typeof GetAccountRequest.Type;

export const GetApiKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiKey: Schema_String,
    includeValue: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type GetApiKeyRequest = typeof GetApiKeyRequest.Type;

export const GetApiKeysRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    position: optionalKey(optionalRestJsonMember(Schema_String)),
    limit: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nameQuery: optionalKey(optionalRestJsonMember(Schema_String)),
    customerId: optionalKey(optionalRestJsonMember(Schema_String)),
    includeValues: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type GetApiKeysRequest = typeof GetApiKeysRequest.Type;

export const GetAuthorizerRequest = DeleteAuthorizerRequest;

export type GetAuthorizerRequest = typeof GetAuthorizerRequest.Type;

export const GetAuthorizersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    position: optionalKey(optionalRestJsonMember(Schema_String)),
    limit: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type GetAuthorizersRequest = typeof GetAuthorizersRequest.Type;

export const GetBasePathMappingRequest = DeleteBasePathMappingRequest;

export type GetBasePathMappingRequest = typeof GetBasePathMappingRequest.Type;

export const GetBasePathMappingResponseContent =
  CreateBasePathMappingResponseContent;

export type GetBasePathMappingResponseContent =
  typeof GetBasePathMappingResponseContent.Type;

export const GetBasePathMappingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainName: Schema_String,
    domainNameId: optionalKey(optionalRestJsonMember(Schema_String)),
    position: optionalKey(optionalRestJsonMember(Schema_String)),
    limit: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type GetBasePathMappingsRequest = typeof GetBasePathMappingsRequest.Type;

export const GetClientCertificateRequest = DeleteClientCertificateRequest;

export type GetClientCertificateRequest =
  typeof GetClientCertificateRequest.Type;

export const GetClientCertificatesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      position: optionalKey(optionalRestJsonMember(Schema_String)),
      limit: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type GetClientCertificatesRequest =
  typeof GetClientCertificatesRequest.Type;

export const GetDeploymentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    deploymentId: Schema_String,
    embed: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }),
);

export type GetDeploymentRequest = typeof GetDeploymentRequest.Type;

export const GetDeploymentsRequest = GetAuthorizersRequest;

export type GetDeploymentsRequest = typeof GetDeploymentsRequest.Type;

export const GetDocumentationPartRequest = DeleteDocumentationPartRequest;

export type GetDocumentationPartRequest =
  typeof GetDocumentationPartRequest.Type;

export const GetDocumentationVersionRequest = DeleteDocumentationVersionRequest;

export type GetDocumentationVersionRequest =
  typeof GetDocumentationVersionRequest.Type;

export const GetDocumentationVersionResponseContent =
  CreateDocumentationVersionResponseContent;

export type GetDocumentationVersionResponseContent =
  typeof GetDocumentationVersionResponseContent.Type;

export const GetDocumentationVersionsRequest = GetAuthorizersRequest;

export type GetDocumentationVersionsRequest =
  typeof GetDocumentationVersionsRequest.Type;

export const GetDomainNameRequest = DeleteDomainNameRequest;

export type GetDomainNameRequest = typeof GetDomainNameRequest.Type;

export const ExportResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    contentType: optionalKey(optionalRestJsonMember(Schema_String)),
    contentDisposition: optionalKey(optionalRestJsonMember(Schema_String)),
    body: optionalKey(Schema_Uint8Array.annotate({ expected: "Uint8Array" })),
  }),
);

export type ExportResponse = typeof ExportResponse.Type;

export const GetGatewayResponsesRequest = GetAuthorizersRequest;

export type GetGatewayResponsesRequest = typeof GetGatewayResponsesRequest.Type;

export const GetIntegrationRequest = DeleteIntegrationRequest;

export type GetIntegrationRequest = typeof GetIntegrationRequest.Type;

export const GetIntegrationResponseRequest = DeleteIntegrationResponseRequest;

export type GetIntegrationResponseRequest =
  typeof GetIntegrationResponseRequest.Type;

export const GetMethodRequest = DeleteIntegrationRequest;

export type GetMethodRequest = typeof GetMethodRequest.Type;

export const GetMethodResponseRequest = DeleteIntegrationResponseRequest;

export type GetMethodResponseRequest = typeof GetMethodResponseRequest.Type;

export const GetModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    modelName: Schema_String,
    flatten: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type GetModelRequest = typeof GetModelRequest.Type;

export const GetModelResponseContent = CreateModelResponseContent;

export type GetModelResponseContent = typeof GetModelResponseContent.Type;

export const GetModelTemplateRequest = DeleteModelRequest;

export type GetModelTemplateRequest = typeof GetModelTemplateRequest.Type;

export const GetModelTemplateResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      value: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetModelTemplateResponseContent =
  typeof GetModelTemplateResponseContent.Type;

export const GetModelsRequest = GetAuthorizersRequest;

export type GetModelsRequest = typeof GetModelsRequest.Type;

export const GetRequestValidatorRequest = DeleteRequestValidatorRequest;

export type GetRequestValidatorRequest = typeof GetRequestValidatorRequest.Type;

export const GetRequestValidatorResponseContent =
  CreateRequestValidatorResponseContent;

export type GetRequestValidatorResponseContent =
  typeof GetRequestValidatorResponseContent.Type;

export const GetRequestValidatorsRequest = GetAuthorizersRequest;

export type GetRequestValidatorsRequest =
  typeof GetRequestValidatorsRequest.Type;

export const GetResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    resourceId: Schema_String,
    embed: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }),
);

export type GetResourceRequest = typeof GetResourceRequest.Type;

export const GetResourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    position: optionalKey(optionalRestJsonMember(Schema_String)),
    limit: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    embed: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }),
);

export type GetResourcesRequest = typeof GetResourcesRequest.Type;

export const GetRestApiRequest = DeleteRestApiRequest;

export type GetRestApiRequest = typeof GetRestApiRequest.Type;

export const GetRestApisRequest = GetClientCertificatesRequest;

export type GetRestApisRequest = typeof GetRestApisRequest.Type;

export const SdkResponse = ExportResponse;

export type SdkResponse = typeof SdkResponse.Type;

export const GetSdkTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String,
  }),
);

export type GetSdkTypeRequest = typeof GetSdkTypeRequest.Type;

export const GetSdkTypesRequest = GetClientCertificatesRequest;

export type GetSdkTypesRequest = typeof GetSdkTypesRequest.Type;

export const GetStageRequest = DeleteStageRequest;

export type GetStageRequest = typeof GetStageRequest.Type;

export const GetStagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    deploymentId: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetStagesRequest = typeof GetStagesRequest.Type;

export const GetTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
    position: optionalKey(optionalRestJsonMember(Schema_String)),
    limit: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type GetTagsRequest = typeof GetTagsRequest.Type;

export const GetUsageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    usagePlanId: Schema_String,
    keyId: optionalKey(optionalRestJsonMember(Schema_String)),
    startDate: Schema_String,
    endDate: Schema_String,
    position: optionalKey(optionalRestJsonMember(Schema_String)),
    limit: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type GetUsageRequest = typeof GetUsageRequest.Type;

export const GetUsagePlanRequest = DeleteUsagePlanRequest;

export type GetUsagePlanRequest = typeof GetUsagePlanRequest.Type;

export const GetUsagePlanKeyRequest = DeleteUsagePlanKeyRequest;

export type GetUsagePlanKeyRequest = typeof GetUsagePlanKeyRequest.Type;

export const GetUsagePlanKeyResponseContent = CreateUsagePlanKeyResponseContent;

export type GetUsagePlanKeyResponseContent =
  typeof GetUsagePlanKeyResponseContent.Type;

export const GetUsagePlanKeysRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    usagePlanId: Schema_String,
    position: optionalKey(optionalRestJsonMember(Schema_String)),
    limit: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nameQuery: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetUsagePlanKeysRequest = typeof GetUsagePlanKeysRequest.Type;

export const GetUsagePlansRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    position: optionalKey(optionalRestJsonMember(Schema_String)),
    keyId: optionalKey(optionalRestJsonMember(Schema_String)),
    limit: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type GetUsagePlansRequest = typeof GetUsagePlansRequest.Type;

export const GetVpcLinkRequest = DeleteVpcLinkRequest;

export type GetVpcLinkRequest = typeof GetVpcLinkRequest.Type;

export const GetVpcLinksRequest = GetClientCertificatesRequest;

export type GetVpcLinksRequest = typeof GetVpcLinksRequest.Type;

export const ImportApiKeysResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ids: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
      warnings: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
);

export type ImportApiKeysResponseContent =
  typeof ImportApiKeysResponseContent.Type;

export const ImportDocumentationPartsResponseContent =
  ImportApiKeysResponseContent;

export type ImportDocumentationPartsResponseContent =
  typeof ImportDocumentationPartsResponseContent.Type;

export const RejectDomainNameAccessAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainNameAccessAssociationArn: Schema_String,
      domainNameArn: Schema_String,
    }),
  );

export type RejectDomainNameAccessAssociationRequest =
  typeof RejectDomainNameAccessAssociationRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateBasePathMappingResponseContent =
  CreateBasePathMappingResponseContent;

export type UpdateBasePathMappingResponseContent =
  typeof UpdateBasePathMappingResponseContent.Type;

export const UpdateDocumentationVersionResponseContent =
  CreateDocumentationVersionResponseContent;

export type UpdateDocumentationVersionResponseContent =
  typeof UpdateDocumentationVersionResponseContent.Type;

export const UpdateModelResponseContent = CreateModelResponseContent;

export type UpdateModelResponseContent = typeof UpdateModelResponseContent.Type;

export const UpdateRequestValidatorResponseContent =
  CreateRequestValidatorResponseContent;

export type UpdateRequestValidatorResponseContent =
  typeof UpdateRequestValidatorResponseContent.Type;

export const StageKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: optionalKey(optionalRestJsonMember(Schema_String)),
    stageName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "StageKey" }),
);

export type StageKey = typeof StageKey.Type;

export const MapOfStringToString = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "MapOfStringToString",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfStringToString = typeof MapOfStringToString.Type;

export const AuthorizerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthorizerType" }),
);

export type AuthorizerType = typeof AuthorizerType.Type;

export const CacheClusterSize = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CacheClusterSize" }),
);

export type CacheClusterSize = typeof CacheClusterSize.Type;

export const SecurityPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SecurityPolicy" }),
);

export type SecurityPolicy = typeof SecurityPolicy.Type;

export const EndpointAccessMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EndpointAccessMode" }),
);

export type EndpointAccessMode = typeof EndpointAccessMode.Type;

export const MutualTlsAuthenticationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      truststoreUri: optionalKey(optionalRestJsonMember(Schema_String)),
      truststoreVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "MutualTlsAuthenticationInput" }),
);

export type MutualTlsAuthenticationInput =
  typeof MutualTlsAuthenticationInput.Type;

export const RoutingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RoutingMode" }),
);

export type RoutingMode = typeof RoutingMode.Type;

export const DomainNameStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DomainNameStatus" }),
);

export type DomainNameStatus = typeof DomainNameStatus.Type;

export const MutualTlsAuthentication = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    truststoreUri: optionalKey(optionalRestJsonMember(Schema_String)),
    truststoreVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    truststoreWarnings: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "MutualTlsAuthentication" }),
);

export type MutualTlsAuthentication = typeof MutualTlsAuthentication.Type;

export const AccessAssociationSourceType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AccessAssociationSourceType" }),
);

export type AccessAssociationSourceType =
  typeof AccessAssociationSourceType.Type;

export const ApiKeySourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApiKeySourceType" }),
);

export type ApiKeySourceType = typeof ApiKeySourceType.Type;

export const ApiStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApiStatus" }),
);

export type ApiStatus = typeof ApiStatus.Type;

export const CacheClusterStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CacheClusterStatus" }),
);

export type CacheClusterStatus = typeof CacheClusterStatus.Type;

export const AccessLogSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    format: optionalKey(optionalRestJsonMember(Schema_String)),
    destinationArn: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AccessLogSettings" }),
);

export type AccessLogSettings = typeof AccessLogSettings.Type;

export const ThrottleSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    burstLimit: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    rateLimit: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
  }).annotate({ identifier: "ThrottleSettings" }),
);

export type ThrottleSettings = typeof ThrottleSettings.Type;

export const VpcLinkStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VpcLinkStatus" }),
);

export type VpcLinkStatus = typeof VpcLinkStatus.Type;

export const GatewayResponseType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GatewayResponseType" }),
);

export type GatewayResponseType = typeof GatewayResponseType.Type;

export const BasePathMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    basePath: optionalKey(optionalRestJsonMember(Schema_String)),
    restApiId: optionalKey(optionalRestJsonMember(Schema_String)),
    stage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BasePathMapping" }),
);

export type BasePathMapping = typeof BasePathMapping.Type;

export const DocumentationPartType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DocumentationPartType" }),
);

export type DocumentationPartType = typeof DocumentationPartType.Type;

export const LocationStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LocationStatusType" }),
);

export type LocationStatusType = typeof LocationStatusType.Type;

export const DocumentationVersion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    version: optionalKey(optionalRestJsonMember(Schema_String)),
    createdDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DocumentationVersion" }),
);

export type DocumentationVersion = typeof DocumentationVersion.Type;

export const ResourceOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceOwner" }),
);

export type ResourceOwner = typeof ResourceOwner.Type;

export const IntegrationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IntegrationType" }),
);

export type IntegrationType = typeof IntegrationType.Type;

export const ConnectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectionType" }),
);

export type ConnectionType = typeof ConnectionType.Type;

export const ContentHandlingStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentHandlingStrategy" }),
);

export type ContentHandlingStrategy = typeof ContentHandlingStrategy.Type;

export const TlsConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    insecureSkipVerification: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "TlsConfig" }),
);

export type TlsConfig = typeof TlsConfig.Type;

export const ResponseTransferMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResponseTransferMode" }),
);

export type ResponseTransferMode = typeof ResponseTransferMode.Type;

export const MapOfStringToBoolean = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Boolean).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "MapOfStringToBoolean",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfStringToBoolean = typeof MapOfStringToBoolean.Type;

export const Model = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    schema: optionalKey(optionalRestJsonMember(Schema_String)),
    contentType: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Model" }),
);

export type Model = typeof Model.Type;

export const RequestValidator = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    validateRequestBody: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    validateRequestParameters: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "RequestValidator" }),
);

export type RequestValidator = typeof RequestValidator.Type;

export const SdkConfigurationProperty = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    friendlyName: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    required: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    defaultValue: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SdkConfigurationProperty" }),
);

export type SdkConfigurationProperty = typeof SdkConfigurationProperty.Type;

export const MapOfKeyUsages = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(
      Schema_Array(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  ).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "MapOfKeyUsages",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfKeyUsages = typeof MapOfKeyUsages.Type;

export const UsagePlanKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    type: optionalKey(optionalRestJsonMember(Schema_String)),
    value: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "UsagePlanKey" }),
);

export type UsagePlanKey = typeof UsagePlanKey.Type;

export const ApiKeysFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApiKeysFormat" }),
);

export type ApiKeysFormat = typeof ApiKeysFormat.Type;

export const PutMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PutMode" }),
);

export type PutMode = typeof PutMode.Type;

export const MapOfStringToList = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(Schema_String)).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "MapOfStringToList",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfStringToList = typeof MapOfStringToList.Type;

export const JwtSigningAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JwtSigningAlgorithm" }),
);

export type JwtSigningAlgorithm = typeof JwtSigningAlgorithm.Type;

export const EndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EndpointType" }),
);

export type EndpointType = typeof EndpointType.Type;

export const IpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IpAddressType" }),
);

export type IpAddressType = typeof IpAddressType.Type;

export const QuotaPeriodType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QuotaPeriodType" }),
);

export type QuotaPeriodType = typeof QuotaPeriodType.Type;

export const Op = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Op" }),
);

export type Op = typeof Op.Type;

export const MethodSnapshot = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    authorizationType: optionalKey(optionalRestJsonMember(Schema_String)),
    apiKeyRequired: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "MethodSnapshot" }),
);

export type MethodSnapshot = typeof MethodSnapshot.Type;

export const UnauthorizedCacheControlHeaderStrategy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "UnauthorizedCacheControlHeaderStrategy",
    }),
  );

export type UnauthorizedCacheControlHeaderStrategy =
  typeof UnauthorizedCacheControlHeaderStrategy.Type;

export const JwtClaimFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JwtClaimFormat" }),
);

export type JwtClaimFormat = typeof JwtClaimFormat.Type;

export const CreateApiKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    enabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    generateDistinctId: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    value: optionalKey(optionalRestJsonMember(Schema_String)),
    stageKeys: optionalKey(optionalRestJsonMember(Schema_Array(StageKey))),
    customerId: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
  }),
);

export type CreateApiKeyRequest = typeof CreateApiKeyRequest.Type;

export const CreateApiKeyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      value: optionalKey(optionalRestJsonMember(Schema_String)),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      customerId: optionalKey(optionalRestJsonMember(Schema_String)),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      enabled: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      createdDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      stageKeys: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    }),
);

export type CreateApiKeyResponseContent =
  typeof CreateApiKeyResponseContent.Type;

export const CreateVpcLinkRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    targetArns: Schema_Array(Schema_String),
    tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
  }),
);

export type CreateVpcLinkRequest = typeof CreateVpcLinkRequest.Type;

export const GenerateClientCertificateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    }),
  );

export type GenerateClientCertificateRequest =
  typeof GenerateClientCertificateRequest.Type;

export const GenerateClientCertificateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientCertificateId: optionalKey(optionalRestJsonMember(Schema_String)),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      pemEncodedCertificate: optionalKey(optionalRestJsonMember(Schema_String)),
      createdDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      expirationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    }),
  );

export type GenerateClientCertificateResponseContent =
  typeof GenerateClientCertificateResponseContent.Type;

export const GetApiKeyResponseContent = CreateApiKeyResponseContent;

export type GetApiKeyResponseContent = typeof GetApiKeyResponseContent.Type;

export const GetClientCertificateResponseContent =
  GenerateClientCertificateResponseContent;

export type GetClientCertificateResponseContent =
  typeof GetClientCertificateResponseContent.Type;

export const GetExportRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    stageName: Schema_String,
    exportType: Schema_String,
    parameters: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    accepts: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetExportRequest = typeof GetExportRequest.Type;

export const GetSdkRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    stageName: Schema_String,
    sdkType: Schema_String,
    parameters: optionalKey(optionalRestJsonMember(MapOfStringToString)),
  }),
);

export type GetSdkRequest = typeof GetSdkRequest.Type;

export const GetTagsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
  }),
);

export type GetTagsResponseContent = typeof GetTagsResponseContent.Type;

export const ImportRestApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    failOnWarnings: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    parameters: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    body: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
  }),
);

export type ImportRestApiRequest = typeof ImportRestApiRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String,
    tags: MapOfStringToString,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const UpdateApiKeyResponseContent = CreateApiKeyResponseContent;

export type UpdateApiKeyResponseContent =
  typeof UpdateApiKeyResponseContent.Type;

export const UpdateClientCertificateResponseContent =
  GenerateClientCertificateResponseContent;

export type UpdateClientCertificateResponseContent =
  typeof UpdateClientCertificateResponseContent.Type;

export const DeploymentCanarySettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    percentTraffic: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    stageVariableOverrides: optionalKey(
      optionalRestJsonMember(MapOfStringToString),
    ),
    useStageCache: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "DeploymentCanarySettings" }),
);

export type DeploymentCanarySettings = typeof DeploymentCanarySettings.Type;

export const CanarySettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    percentTraffic: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    deploymentId: optionalKey(optionalRestJsonMember(Schema_String)),
    stageVariableOverrides: optionalKey(
      optionalRestJsonMember(MapOfStringToString),
    ),
    useStageCache: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "CanarySettings" }),
);

export type CanarySettings = typeof CanarySettings.Type;

export const ApiKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    value: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    customerId: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    enabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    createdDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    stageKeys: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
  }).annotate({ identifier: "ApiKey" }),
);

export type ApiKey = typeof ApiKey.Type;

export const ClientCertificate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientCertificateId: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    pemEncodedCertificate: optionalKey(optionalRestJsonMember(Schema_String)),
    createdDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    expirationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
  }).annotate({ identifier: "ClientCertificate" }),
);

export type ClientCertificate = typeof ClientCertificate.Type;

export const CreateDomainNameAccessAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainNameArn: Schema_String,
      accessAssociationSourceType: AccessAssociationSourceType,
      accessAssociationSource: Schema_String,
      tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    }),
  );

export type CreateDomainNameAccessAssociationRequest =
  typeof CreateDomainNameAccessAssociationRequest.Type;

export const CreateDomainNameAccessAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      domainNameAccessAssociationArn: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      domainNameArn: optionalKey(optionalRestJsonMember(Schema_String)),
      accessAssociationSourceType: optionalKey(
        optionalRestJsonMember(AccessAssociationSourceType),
      ),
      accessAssociationSource: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    }),
  );

export type CreateDomainNameAccessAssociationResponseContent =
  typeof CreateDomainNameAccessAssociationResponseContent.Type;

export const DomainNameAccessAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainNameAccessAssociationArn: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      domainNameArn: optionalKey(optionalRestJsonMember(Schema_String)),
      accessAssociationSourceType: optionalKey(
        optionalRestJsonMember(AccessAssociationSourceType),
      ),
      accessAssociationSource: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    }).annotate({ identifier: "DomainNameAccessAssociation" }),
);

export type DomainNameAccessAssociation =
  typeof DomainNameAccessAssociation.Type;

export const GetAccountResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cloudwatchRoleArn: optionalKey(optionalRestJsonMember(Schema_String)),
    throttleSettings: optionalKey(optionalRestJsonMember(ThrottleSettings)),
    features: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    apiKeyVersion: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetAccountResponseContent = typeof GetAccountResponseContent.Type;

export const UpdateAccountResponseContent = GetAccountResponseContent;

export type UpdateAccountResponseContent =
  typeof UpdateAccountResponseContent.Type;

export const MapOfApiStageThrottleSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, ThrottleSettings).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "MapOfApiStageThrottleSettings",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type MapOfApiStageThrottleSettings =
  typeof MapOfApiStageThrottleSettings.Type;

export const CreateVpcLinkResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      targetArns: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      status: optionalKey(optionalRestJsonMember(VpcLinkStatus)),
      statusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    }),
);

export type CreateVpcLinkResponseContent =
  typeof CreateVpcLinkResponseContent.Type;

export const GetVpcLinkResponseContent = CreateVpcLinkResponseContent;

export type GetVpcLinkResponseContent = typeof GetVpcLinkResponseContent.Type;

export const UpdateVpcLinkResponseContent = CreateVpcLinkResponseContent;

export type UpdateVpcLinkResponseContent =
  typeof UpdateVpcLinkResponseContent.Type;

export const VpcLink = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    targetArns: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    status: optionalKey(optionalRestJsonMember(VpcLinkStatus)),
    statusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
  }).annotate({ identifier: "VpcLink" }),
);

export type VpcLink = typeof VpcLink.Type;

export const DeleteGatewayResponseRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      restApiId: Schema_String,
      responseType: GatewayResponseType,
    }),
);

export type DeleteGatewayResponseRequest =
  typeof DeleteGatewayResponseRequest.Type;

export const GetGatewayResponseRequest = DeleteGatewayResponseRequest;

export type GetGatewayResponseRequest = typeof GetGatewayResponseRequest.Type;

export const GetGatewayResponseResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      responseType: optionalKey(optionalRestJsonMember(GatewayResponseType)),
      statusCode: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      responseParameters: optionalKey(
        optionalRestJsonMember(MapOfStringToString),
      ),
      responseTemplates: optionalKey(
        optionalRestJsonMember(MapOfStringToString),
      ),
      defaultResponse: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type GetGatewayResponseResponseContent =
  typeof GetGatewayResponseResponseContent.Type;

export const PutGatewayResponseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    responseType: GatewayResponseType,
    statusCode: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    responseParameters: optionalKey(
      optionalRestJsonMember(MapOfStringToString),
    ),
    responseTemplates: optionalKey(optionalRestJsonMember(MapOfStringToString)),
  }),
);

export type PutGatewayResponseRequest = typeof PutGatewayResponseRequest.Type;

export const PutGatewayResponseResponseContent =
  GetGatewayResponseResponseContent;

export type PutGatewayResponseResponseContent =
  typeof PutGatewayResponseResponseContent.Type;

export const UpdateGatewayResponseResponseContent =
  GetGatewayResponseResponseContent;

export type UpdateGatewayResponseResponseContent =
  typeof UpdateGatewayResponseResponseContent.Type;

export const GatewayResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    responseType: optionalKey(optionalRestJsonMember(GatewayResponseType)),
    statusCode: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    responseParameters: optionalKey(
      optionalRestJsonMember(MapOfStringToString),
    ),
    responseTemplates: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    defaultResponse: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "GatewayResponse" }),
);

export type GatewayResponse = typeof GatewayResponse.Type;

export const GetBasePathMappingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      item: optionalKey(optionalRestJsonMember(Schema_Array(BasePathMapping))),
      position: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetBasePathMappingsResponseContent =
  typeof GetBasePathMappingsResponseContent.Type;

export const DocumentationPartLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: DocumentationPartType,
    path: optionalKey(optionalRestJsonMember(Schema_String)),
    method: optionalKey(optionalRestJsonMember(Schema_String)),
    statusCode: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DocumentationPartLocation" }),
);

export type DocumentationPartLocation = typeof DocumentationPartLocation.Type;

export const GetDocumentationPartsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      restApiId: Schema_String,
      type: optionalKey(optionalRestJsonMember(DocumentationPartType)),
      nameQuery: optionalKey(optionalRestJsonMember(Schema_String)),
      path: optionalKey(optionalRestJsonMember(Schema_String)),
      position: optionalKey(optionalRestJsonMember(Schema_String)),
      limit: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      locationStatus: optionalKey(optionalRestJsonMember(LocationStatusType)),
    }),
);

export type GetDocumentationPartsRequest =
  typeof GetDocumentationPartsRequest.Type;

export const GetDocumentationVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      item: optionalKey(
        optionalRestJsonMember(Schema_Array(DocumentationVersion)),
      ),
      position: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetDocumentationVersionsResponseContent =
  typeof GetDocumentationVersionsResponseContent.Type;

export const GetDomainNameAccessAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      position: optionalKey(optionalRestJsonMember(Schema_String)),
      limit: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      resourceOwner: optionalKey(optionalRestJsonMember(ResourceOwner)),
    }),
  );

export type GetDomainNameAccessAssociationsRequest =
  typeof GetDomainNameAccessAssociationsRequest.Type;

export const GetDomainNamesRequest = GetDomainNameAccessAssociationsRequest;

export type GetDomainNamesRequest = typeof GetDomainNamesRequest.Type;

export const GetIntegrationResponseResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      statusCode: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      selectionPattern: optionalKey(optionalRestJsonMember(Schema_String)),
      responseParameters: optionalKey(
        optionalRestJsonMember(MapOfStringToString),
      ),
      responseTemplates: optionalKey(
        optionalRestJsonMember(MapOfStringToString),
      ),
      contentHandling: optionalKey(
        optionalRestJsonMember(ContentHandlingStrategy),
      ),
    }),
  );

export type GetIntegrationResponseResponseContent =
  typeof GetIntegrationResponseResponseContent.Type;

export const PutIntegrationResponseRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      restApiId: Schema_String,
      resourceId: Schema_String,
      httpMethod: Schema_String,
      statusCode: Schema_String.check(schemaPattern),
      selectionPattern: optionalKey(optionalRestJsonMember(Schema_String)),
      responseParameters: optionalKey(
        optionalRestJsonMember(MapOfStringToString),
      ),
      responseTemplates: optionalKey(
        optionalRestJsonMember(MapOfStringToString),
      ),
      contentHandling: optionalKey(
        optionalRestJsonMember(ContentHandlingStrategy),
      ),
    }),
);

export type PutIntegrationResponseRequest =
  typeof PutIntegrationResponseRequest.Type;

export const PutIntegrationResponseResponseContent =
  GetIntegrationResponseResponseContent;

export type PutIntegrationResponseResponseContent =
  typeof PutIntegrationResponseResponseContent.Type;

export const UpdateIntegrationResponseResponseContent =
  GetIntegrationResponseResponseContent;

export type UpdateIntegrationResponseResponseContent =
  typeof UpdateIntegrationResponseResponseContent.Type;

export const IntegrationResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    statusCode: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    selectionPattern: optionalKey(optionalRestJsonMember(Schema_String)),
    responseParameters: optionalKey(
      optionalRestJsonMember(MapOfStringToString),
    ),
    responseTemplates: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    contentHandling: optionalKey(
      optionalRestJsonMember(ContentHandlingStrategy),
    ),
  }).annotate({ identifier: "IntegrationResponse" }),
);

export type IntegrationResponse = typeof IntegrationResponse.Type;

export const PutIntegrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    resourceId: Schema_String,
    requestHttpMethod: Schema_String,
    type: IntegrationType,
    httpMethod: optionalKey(optionalRestJsonMember(Schema_String)),
    uri: optionalKey(optionalRestJsonMember(Schema_String)),
    connectionType: optionalKey(optionalRestJsonMember(ConnectionType)),
    connectionId: optionalKey(optionalRestJsonMember(Schema_String)),
    credentials: optionalKey(optionalRestJsonMember(Schema_String)),
    requestParameters: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    requestTemplates: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    passthroughBehavior: optionalKey(optionalRestJsonMember(Schema_String)),
    cacheNamespace: optionalKey(optionalRestJsonMember(Schema_String)),
    cacheKeyParameters: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    contentHandling: optionalKey(
      optionalRestJsonMember(ContentHandlingStrategy),
    ),
    timeoutInMillis: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    tlsConfig: optionalKey(optionalRestJsonMember(TlsConfig)),
    responseTransferMode: optionalKey(
      optionalRestJsonMember(ResponseTransferMode),
    ),
    integrationTarget: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type PutIntegrationRequest = typeof PutIntegrationRequest.Type;

export const GetMethodResponseResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      statusCode: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      responseParameters: optionalKey(
        optionalRestJsonMember(MapOfStringToBoolean),
      ),
      responseModels: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    }),
  );

export type GetMethodResponseResponseContent =
  typeof GetMethodResponseResponseContent.Type;

export const PutMethodRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    resourceId: Schema_String,
    httpMethod: Schema_String,
    authorizationType: Schema_String,
    authorizerId: optionalKey(optionalRestJsonMember(Schema_String)),
    apiKeyRequired: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    operationName: optionalKey(optionalRestJsonMember(Schema_String)),
    requestParameters: optionalKey(
      optionalRestJsonMember(MapOfStringToBoolean),
    ),
    requestModels: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    requestValidatorId: optionalKey(optionalRestJsonMember(Schema_String)),
    authorizationScopes: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }),
);

export type PutMethodRequest = typeof PutMethodRequest.Type;

export const PutMethodResponseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    resourceId: Schema_String,
    httpMethod: Schema_String,
    statusCode: Schema_String.check(schemaPattern),
    responseParameters: optionalKey(
      optionalRestJsonMember(MapOfStringToBoolean),
    ),
    responseModels: optionalKey(optionalRestJsonMember(MapOfStringToString)),
  }),
);

export type PutMethodResponseRequest = typeof PutMethodResponseRequest.Type;

export const PutMethodResponseResponseContent =
  GetMethodResponseResponseContent;

export type PutMethodResponseResponseContent =
  typeof PutMethodResponseResponseContent.Type;

export const UpdateMethodResponseResponseContent =
  GetMethodResponseResponseContent;

export type UpdateMethodResponseResponseContent =
  typeof UpdateMethodResponseResponseContent.Type;

export const MethodResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    statusCode: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    responseParameters: optionalKey(
      optionalRestJsonMember(MapOfStringToBoolean),
    ),
    responseModels: optionalKey(optionalRestJsonMember(MapOfStringToString)),
  }).annotate({ identifier: "MethodResponse" }),
);

export type MethodResponse = typeof MethodResponse.Type;

export const GetModelsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    item: optionalKey(optionalRestJsonMember(Schema_Array(Model))),
    position: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetModelsResponseContent = typeof GetModelsResponseContent.Type;

export const GetRequestValidatorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      item: optionalKey(optionalRestJsonMember(Schema_Array(RequestValidator))),
      position: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetRequestValidatorsResponseContent =
  typeof GetRequestValidatorsResponseContent.Type;

export const GetSdkTypeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    friendlyName: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    configurationProperties: optionalKey(
      optionalRestJsonMember(Schema_Array(SdkConfigurationProperty)),
    ),
  }),
);

export type GetSdkTypeResponseContent = typeof GetSdkTypeResponseContent.Type;

export const SdkType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    friendlyName: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    configurationProperties: optionalKey(
      optionalRestJsonMember(Schema_Array(SdkConfigurationProperty)),
    ),
  }).annotate({ identifier: "SdkType" }),
);

export type SdkType = typeof SdkType.Type;

export const GetUsageResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    usagePlanId: optionalKey(optionalRestJsonMember(Schema_String)),
    startDate: optionalKey(optionalRestJsonMember(Schema_String)),
    endDate: optionalKey(optionalRestJsonMember(Schema_String)),
    values: optionalKey(optionalRestJsonMember(MapOfKeyUsages)),
    position: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetUsageResponseContent = typeof GetUsageResponseContent.Type;

export const UpdateUsageResponseContent = GetUsageResponseContent;

export type UpdateUsageResponseContent = typeof UpdateUsageResponseContent.Type;

export const GetUsagePlanKeysResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      item: optionalKey(optionalRestJsonMember(Schema_Array(UsagePlanKey))),
      position: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetUsagePlanKeysResponseContent =
  typeof GetUsagePlanKeysResponseContent.Type;

export const ImportApiKeysRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    body: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    format: ApiKeysFormat,
    failOnWarnings: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type ImportApiKeysRequest = typeof ImportApiKeysRequest.Type;

export const ImportDocumentationPartsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      restApiId: Schema_String,
      mode: optionalKey(optionalRestJsonMember(PutMode)),
      failOnWarnings: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      body: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    }),
);

export type ImportDocumentationPartsRequest =
  typeof ImportDocumentationPartsRequest.Type;

export const PutRestApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    mode: optionalKey(optionalRestJsonMember(PutMode)),
    failOnWarnings: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    parameters: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    body: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
  }),
);

export type PutRestApiRequest = typeof PutRestApiRequest.Type;

export const TestInvokeAuthorizerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      restApiId: Schema_String,
      authorizerId: Schema_String,
      headers: optionalKey(optionalRestJsonMember(MapOfStringToString)),
      multiValueHeaders: optionalKey(optionalRestJsonMember(MapOfStringToList)),
      pathWithQueryString: optionalKey(optionalRestJsonMember(Schema_String)),
      body: optionalKey(optionalRestJsonMember(Schema_String)),
      stageVariables: optionalKey(optionalRestJsonMember(MapOfStringToString)),
      additionalContext: optionalKey(
        optionalRestJsonMember(MapOfStringToString),
      ),
    }),
);

export type TestInvokeAuthorizerRequest =
  typeof TestInvokeAuthorizerRequest.Type;

export const TestInvokeAuthorizerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientStatus: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      log: optionalKey(optionalRestJsonMember(Schema_String)),
      latency: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      principalId: optionalKey(optionalRestJsonMember(Schema_String)),
      policy: optionalKey(optionalRestJsonMember(Schema_String)),
      authorization: optionalKey(optionalRestJsonMember(MapOfStringToList)),
      claims: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    }),
  );

export type TestInvokeAuthorizerResponseContent =
  typeof TestInvokeAuthorizerResponseContent.Type;

export const TestInvokeMethodRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    resourceId: Schema_String,
    httpMethod: Schema_String,
    pathWithQueryString: optionalKey(optionalRestJsonMember(Schema_String)),
    body: optionalKey(optionalRestJsonMember(Schema_String)),
    headers: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    multiValueHeaders: optionalKey(optionalRestJsonMember(MapOfStringToList)),
    clientCertificateId: optionalKey(optionalRestJsonMember(Schema_String)),
    stageVariables: optionalKey(optionalRestJsonMember(MapOfStringToString)),
  }),
);

export type TestInvokeMethodRequest = typeof TestInvokeMethodRequest.Type;

export const TestInvokeMethodResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      status: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      body: optionalKey(optionalRestJsonMember(Schema_String)),
      headers: optionalKey(optionalRestJsonMember(MapOfStringToString)),
      multiValueHeaders: optionalKey(optionalRestJsonMember(MapOfStringToList)),
      log: optionalKey(optionalRestJsonMember(Schema_String)),
      latency: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type TestInvokeMethodResponseContent =
  typeof TestInvokeMethodResponseContent.Type;

export const EndpointConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    types: optionalKey(optionalRestJsonMember(Schema_Array(EndpointType))),
    ipAddressType: optionalKey(optionalRestJsonMember(IpAddressType)),
    vpcEndpointIds: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "EndpointConfiguration" }),
);

export type EndpointConfiguration = typeof EndpointConfiguration.Type;

export const QuotaSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    limit: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    offset: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    period: optionalKey(optionalRestJsonMember(QuotaPeriodType)),
  }).annotate({ identifier: "QuotaSettings" }),
);

export type QuotaSettings = typeof QuotaSettings.Type;

export const PatchOperation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    op: optionalKey(optionalRestJsonMember(Op)),
    path: optionalKey(optionalRestJsonMember(Schema_String)),
    value: optionalKey(optionalRestJsonMember(Schema_String)),
    from: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PatchOperation" }),
);

export type PatchOperation = typeof PatchOperation.Type;

export const MapOfMethodSnapshot = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, MethodSnapshot).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "MapOfMethodSnapshot",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfMethodSnapshot = typeof MapOfMethodSnapshot.Type;

export const MethodSetting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    metricsEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    loggingLevel: optionalKey(optionalRestJsonMember(Schema_String)),
    dataTraceEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    throttlingBurstLimit: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    throttlingRateLimit: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    cachingEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    cacheTtlInSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    cacheDataEncrypted: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    requireAuthorizationForCacheControl: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    unauthorizedCacheControlHeaderStrategy: optionalKey(
      optionalRestJsonMember(UnauthorizedCacheControlHeaderStrategy),
    ),
  }).annotate({ identifier: "MethodSetting" }),
);

export type MethodSetting = typeof MethodSetting.Type;

export const JwtAdditionalClaim = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    claimName: Schema_String,
    format: JwtClaimFormat,
    required: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    expectedValues: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "JwtAdditionalClaim" }),
);

export type JwtAdditionalClaim = typeof JwtAdditionalClaim.Type;

export const CreateDeploymentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    stageName: optionalKey(optionalRestJsonMember(Schema_String)),
    stageDescription: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    cacheClusterEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    cacheClusterSize: optionalKey(optionalRestJsonMember(CacheClusterSize)),
    variables: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    canarySettings: optionalKey(
      optionalRestJsonMember(DeploymentCanarySettings),
    ),
    tracingEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type CreateDeploymentRequest = typeof CreateDeploymentRequest.Type;

export const CreateStageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    stageName: Schema_String,
    deploymentId: Schema_String,
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    cacheClusterEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    cacheClusterSize: optionalKey(optionalRestJsonMember(CacheClusterSize)),
    variables: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    documentationVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    canarySettings: optionalKey(optionalRestJsonMember(CanarySettings)),
    tracingEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
  }),
);

export type CreateStageRequest = typeof CreateStageRequest.Type;

export const GetApiKeysResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    warnings: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    item: optionalKey(optionalRestJsonMember(Schema_Array(ApiKey))),
    position: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetApiKeysResponseContent = typeof GetApiKeysResponseContent.Type;

export const GetClientCertificatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      item: optionalKey(
        optionalRestJsonMember(Schema_Array(ClientCertificate)),
      ),
      position: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetClientCertificatesResponseContent =
  typeof GetClientCertificatesResponseContent.Type;

export const GetDomainNameAccessAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      item: optionalKey(
        optionalRestJsonMember(Schema_Array(DomainNameAccessAssociation)),
      ),
      position: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetDomainNameAccessAssociationsResponseContent =
  typeof GetDomainNameAccessAssociationsResponseContent.Type;

export const ApiStage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiId: optionalKey(optionalRestJsonMember(Schema_String)),
    stage: optionalKey(optionalRestJsonMember(Schema_String)),
    throttle: optionalKey(
      optionalRestJsonMember(MapOfApiStageThrottleSettings),
    ),
  }).annotate({ identifier: "ApiStage" }),
);

export type ApiStage = typeof ApiStage.Type;

export const GetVpcLinksResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    item: optionalKey(optionalRestJsonMember(Schema_Array(VpcLink))),
    position: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetVpcLinksResponseContent = typeof GetVpcLinksResponseContent.Type;

export const GetGatewayResponsesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      item: optionalKey(optionalRestJsonMember(Schema_Array(GatewayResponse))),
      position: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetGatewayResponsesResponseContent =
  typeof GetGatewayResponsesResponseContent.Type;

export const CreateDocumentationPartRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      restApiId: Schema_String,
      location: DocumentationPartLocation,
      properties: Schema_String,
    }),
);

export type CreateDocumentationPartRequest =
  typeof CreateDocumentationPartRequest.Type;

export const CreateDocumentationPartResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      location: optionalKey(optionalRestJsonMember(DocumentationPartLocation)),
      properties: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateDocumentationPartResponseContent =
  typeof CreateDocumentationPartResponseContent.Type;

export const GetDocumentationPartResponseContent =
  CreateDocumentationPartResponseContent;

export type GetDocumentationPartResponseContent =
  typeof GetDocumentationPartResponseContent.Type;

export const UpdateDocumentationPartResponseContent =
  CreateDocumentationPartResponseContent;

export type UpdateDocumentationPartResponseContent =
  typeof UpdateDocumentationPartResponseContent.Type;

export const DocumentationPart = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    location: optionalKey(optionalRestJsonMember(DocumentationPartLocation)),
    properties: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DocumentationPart" }),
);

export type DocumentationPart = typeof DocumentationPart.Type;

export const MapOfIntegrationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, IntegrationResponse).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "MapOfIntegrationResponse",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfIntegrationResponse = typeof MapOfIntegrationResponse.Type;

export const MapOfMethodResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, MethodResponse).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "MapOfMethodResponse",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfMethodResponse = typeof MapOfMethodResponse.Type;

export const GetSdkTypesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    item: optionalKey(optionalRestJsonMember(Schema_Array(SdkType))),
  }),
);

export type GetSdkTypesResponseContent = typeof GetSdkTypesResponseContent.Type;

export const CreateDomainNameRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainName: Schema_String,
    certificateName: optionalKey(optionalRestJsonMember(Schema_String)),
    certificateBody: optionalKey(optionalRestJsonMember(Schema_String)),
    certificatePrivateKey: optionalKey(optionalRestJsonMember(Schema_String)),
    certificateChain: optionalKey(optionalRestJsonMember(Schema_String)),
    certificateArn: optionalKey(optionalRestJsonMember(Schema_String)),
    regionalCertificateName: optionalKey(optionalRestJsonMember(Schema_String)),
    regionalCertificateArn: optionalKey(optionalRestJsonMember(Schema_String)),
    endpointConfiguration: optionalKey(
      optionalRestJsonMember(EndpointConfiguration),
    ),
    tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    securityPolicy: optionalKey(optionalRestJsonMember(SecurityPolicy)),
    endpointAccessMode: optionalKey(optionalRestJsonMember(EndpointAccessMode)),
    mutualTlsAuthentication: optionalKey(
      optionalRestJsonMember(MutualTlsAuthenticationInput),
    ),
    ownershipVerificationCertificateArn: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    policy: optionalKey(optionalRestJsonMember(Schema_String)),
    routingMode: optionalKey(optionalRestJsonMember(RoutingMode)),
  }),
);

export type CreateDomainNameRequest = typeof CreateDomainNameRequest.Type;

export const CreateDomainNameResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainName: optionalKey(optionalRestJsonMember(Schema_String)),
      domainNameId: optionalKey(optionalRestJsonMember(Schema_String)),
      domainNameArn: optionalKey(optionalRestJsonMember(Schema_String)),
      certificateName: optionalKey(optionalRestJsonMember(Schema_String)),
      certificateArn: optionalKey(optionalRestJsonMember(Schema_String)),
      certificateUploadDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      regionalDomainName: optionalKey(optionalRestJsonMember(Schema_String)),
      regionalHostedZoneId: optionalKey(optionalRestJsonMember(Schema_String)),
      regionalCertificateName: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      regionalCertificateArn: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      distributionDomainName: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      distributionHostedZoneId: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      endpointConfiguration: optionalKey(
        optionalRestJsonMember(EndpointConfiguration),
      ),
      domainNameStatus: optionalKey(optionalRestJsonMember(DomainNameStatus)),
      domainNameStatusMessage: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      securityPolicy: optionalKey(optionalRestJsonMember(SecurityPolicy)),
      endpointAccessMode: optionalKey(
        optionalRestJsonMember(EndpointAccessMode),
      ),
      tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
      mutualTlsAuthentication: optionalKey(
        optionalRestJsonMember(MutualTlsAuthentication),
      ),
      ownershipVerificationCertificateArn: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      managementPolicy: optionalKey(optionalRestJsonMember(Schema_String)),
      policy: optionalKey(optionalRestJsonMember(Schema_String)),
      routingMode: optionalKey(optionalRestJsonMember(RoutingMode)),
    }),
);

export type CreateDomainNameResponseContent =
  typeof CreateDomainNameResponseContent.Type;

export const CreateRestApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    version: optionalKey(optionalRestJsonMember(Schema_String)),
    cloneFrom: optionalKey(optionalRestJsonMember(Schema_String)),
    binaryMediaTypes: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    minimumCompressionSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    apiKeySource: optionalKey(optionalRestJsonMember(ApiKeySourceType)),
    endpointConfiguration: optionalKey(
      optionalRestJsonMember(EndpointConfiguration),
    ),
    policy: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    disableExecuteApiEndpoint: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    securityPolicy: optionalKey(optionalRestJsonMember(SecurityPolicy)),
    endpointAccessMode: optionalKey(optionalRestJsonMember(EndpointAccessMode)),
  }),
);

export type CreateRestApiRequest = typeof CreateRestApiRequest.Type;

export const CreateRestApiResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      createdDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      version: optionalKey(optionalRestJsonMember(Schema_String)),
      warnings: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      binaryMediaTypes: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      minimumCompressionSize: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      apiKeySource: optionalKey(optionalRestJsonMember(ApiKeySourceType)),
      endpointConfiguration: optionalKey(
        optionalRestJsonMember(EndpointConfiguration),
      ),
      policy: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
      disableExecuteApiEndpoint: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      rootResourceId: optionalKey(optionalRestJsonMember(Schema_String)),
      securityPolicy: optionalKey(optionalRestJsonMember(SecurityPolicy)),
      endpointAccessMode: optionalKey(
        optionalRestJsonMember(EndpointAccessMode),
      ),
      apiStatus: optionalKey(optionalRestJsonMember(ApiStatus)),
      apiStatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateRestApiResponseContent =
  typeof CreateRestApiResponseContent.Type;

export const GetDomainNameResponseContent = CreateDomainNameResponseContent;

export type GetDomainNameResponseContent =
  typeof GetDomainNameResponseContent.Type;

export const GetRestApiResponseContent = CreateRestApiResponseContent;

export type GetRestApiResponseContent = typeof GetRestApiResponseContent.Type;

export const ImportRestApiResponseContent = CreateRestApiResponseContent;

export type ImportRestApiResponseContent =
  typeof ImportRestApiResponseContent.Type;

export const PutRestApiResponseContent = CreateRestApiResponseContent;

export type PutRestApiResponseContent = typeof PutRestApiResponseContent.Type;

export const UpdateDomainNameResponseContent = CreateDomainNameResponseContent;

export type UpdateDomainNameResponseContent =
  typeof UpdateDomainNameResponseContent.Type;

export const UpdateRestApiResponseContent = CreateRestApiResponseContent;

export type UpdateRestApiResponseContent =
  typeof UpdateRestApiResponseContent.Type;

export const DomainName = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainName: optionalKey(optionalRestJsonMember(Schema_String)),
    domainNameId: optionalKey(optionalRestJsonMember(Schema_String)),
    domainNameArn: optionalKey(optionalRestJsonMember(Schema_String)),
    certificateName: optionalKey(optionalRestJsonMember(Schema_String)),
    certificateArn: optionalKey(optionalRestJsonMember(Schema_String)),
    certificateUploadDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    regionalDomainName: optionalKey(optionalRestJsonMember(Schema_String)),
    regionalHostedZoneId: optionalKey(optionalRestJsonMember(Schema_String)),
    regionalCertificateName: optionalKey(optionalRestJsonMember(Schema_String)),
    regionalCertificateArn: optionalKey(optionalRestJsonMember(Schema_String)),
    distributionDomainName: optionalKey(optionalRestJsonMember(Schema_String)),
    distributionHostedZoneId: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    endpointConfiguration: optionalKey(
      optionalRestJsonMember(EndpointConfiguration),
    ),
    domainNameStatus: optionalKey(optionalRestJsonMember(DomainNameStatus)),
    domainNameStatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    securityPolicy: optionalKey(optionalRestJsonMember(SecurityPolicy)),
    endpointAccessMode: optionalKey(optionalRestJsonMember(EndpointAccessMode)),
    tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    mutualTlsAuthentication: optionalKey(
      optionalRestJsonMember(MutualTlsAuthentication),
    ),
    ownershipVerificationCertificateArn: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    managementPolicy: optionalKey(optionalRestJsonMember(Schema_String)),
    policy: optionalKey(optionalRestJsonMember(Schema_String)),
    routingMode: optionalKey(optionalRestJsonMember(RoutingMode)),
  }).annotate({ identifier: "DomainName" }),
);

export type DomainName = typeof DomainName.Type;

export const RestApi = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    createdDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    version: optionalKey(optionalRestJsonMember(Schema_String)),
    warnings: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    binaryMediaTypes: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    minimumCompressionSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    apiKeySource: optionalKey(optionalRestJsonMember(ApiKeySourceType)),
    endpointConfiguration: optionalKey(
      optionalRestJsonMember(EndpointConfiguration),
    ),
    policy: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    disableExecuteApiEndpoint: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    rootResourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    securityPolicy: optionalKey(optionalRestJsonMember(SecurityPolicy)),
    endpointAccessMode: optionalKey(optionalRestJsonMember(EndpointAccessMode)),
    apiStatus: optionalKey(optionalRestJsonMember(ApiStatus)),
    apiStatusMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RestApi" }),
);

export type RestApi = typeof RestApi.Type;

export const UpdateAccountRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    patchOperations: optionalKey(
      optionalRestJsonMember(Schema_Array(PatchOperation)),
    ),
  }),
);

export type UpdateAccountRequest = typeof UpdateAccountRequest.Type;

export const UpdateApiKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiKey: Schema_String,
    patchOperations: optionalKey(
      optionalRestJsonMember(Schema_Array(PatchOperation)),
    ),
  }),
);

export type UpdateApiKeyRequest = typeof UpdateApiKeyRequest.Type;

export const UpdateAuthorizerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    authorizerId: Schema_String,
    patchOperations: optionalKey(
      optionalRestJsonMember(Schema_Array(PatchOperation)),
    ),
  }),
);

export type UpdateAuthorizerRequest = typeof UpdateAuthorizerRequest.Type;

export const UpdateBasePathMappingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainName: Schema_String,
      domainNameId: optionalKey(optionalRestJsonMember(Schema_String)),
      basePath: Schema_String,
      patchOperations: optionalKey(
        optionalRestJsonMember(Schema_Array(PatchOperation)),
      ),
    }),
);

export type UpdateBasePathMappingRequest =
  typeof UpdateBasePathMappingRequest.Type;

export const UpdateClientCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clientCertificateId: Schema_String,
      patchOperations: optionalKey(
        optionalRestJsonMember(Schema_Array(PatchOperation)),
      ),
    }),
);

export type UpdateClientCertificateRequest =
  typeof UpdateClientCertificateRequest.Type;

export const UpdateDeploymentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    deploymentId: Schema_String,
    patchOperations: optionalKey(
      optionalRestJsonMember(Schema_Array(PatchOperation)),
    ),
  }),
);

export type UpdateDeploymentRequest = typeof UpdateDeploymentRequest.Type;

export const UpdateDocumentationPartRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      restApiId: Schema_String,
      documentationPartId: Schema_String,
      patchOperations: optionalKey(
        optionalRestJsonMember(Schema_Array(PatchOperation)),
      ),
    }),
);

export type UpdateDocumentationPartRequest =
  typeof UpdateDocumentationPartRequest.Type;

export const UpdateDocumentationVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      restApiId: Schema_String,
      documentationVersion: Schema_String,
      patchOperations: optionalKey(
        optionalRestJsonMember(Schema_Array(PatchOperation)),
      ),
    }),
  );

export type UpdateDocumentationVersionRequest =
  typeof UpdateDocumentationVersionRequest.Type;

export const UpdateDomainNameRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainName: Schema_String,
    domainNameId: optionalKey(optionalRestJsonMember(Schema_String)),
    patchOperations: optionalKey(
      optionalRestJsonMember(Schema_Array(PatchOperation)),
    ),
  }),
);

export type UpdateDomainNameRequest = typeof UpdateDomainNameRequest.Type;

export const UpdateGatewayResponseRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      restApiId: Schema_String,
      responseType: GatewayResponseType,
      patchOperations: optionalKey(
        optionalRestJsonMember(Schema_Array(PatchOperation)),
      ),
    }),
);

export type UpdateGatewayResponseRequest =
  typeof UpdateGatewayResponseRequest.Type;

export const UpdateIntegrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    resourceId: Schema_String,
    httpMethod: Schema_String,
    patchOperations: optionalKey(
      optionalRestJsonMember(Schema_Array(PatchOperation)),
    ),
  }),
);

export type UpdateIntegrationRequest = typeof UpdateIntegrationRequest.Type;

export const UpdateIntegrationResponseRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      restApiId: Schema_String,
      resourceId: Schema_String,
      httpMethod: Schema_String,
      statusCode: Schema_String.check(schemaPattern),
      patchOperations: optionalKey(
        optionalRestJsonMember(Schema_Array(PatchOperation)),
      ),
    }),
  );

export type UpdateIntegrationResponseRequest =
  typeof UpdateIntegrationResponseRequest.Type;

export const UpdateMethodRequest = UpdateIntegrationRequest;

export type UpdateMethodRequest = typeof UpdateMethodRequest.Type;

export const UpdateMethodResponseRequest = UpdateIntegrationResponseRequest;

export type UpdateMethodResponseRequest =
  typeof UpdateMethodResponseRequest.Type;

export const UpdateModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    modelName: Schema_String,
    patchOperations: optionalKey(
      optionalRestJsonMember(Schema_Array(PatchOperation)),
    ),
  }),
);

export type UpdateModelRequest = typeof UpdateModelRequest.Type;

export const UpdateRequestValidatorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      restApiId: Schema_String,
      requestValidatorId: Schema_String,
      patchOperations: optionalKey(
        optionalRestJsonMember(Schema_Array(PatchOperation)),
      ),
    }),
);

export type UpdateRequestValidatorRequest =
  typeof UpdateRequestValidatorRequest.Type;

export const UpdateResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    resourceId: Schema_String,
    patchOperations: optionalKey(
      optionalRestJsonMember(Schema_Array(PatchOperation)),
    ),
  }),
);

export type UpdateResourceRequest = typeof UpdateResourceRequest.Type;

export const UpdateRestApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    patchOperations: optionalKey(
      optionalRestJsonMember(Schema_Array(PatchOperation)),
    ),
  }),
);

export type UpdateRestApiRequest = typeof UpdateRestApiRequest.Type;

export const UpdateStageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    stageName: Schema_String,
    patchOperations: optionalKey(
      optionalRestJsonMember(Schema_Array(PatchOperation)),
    ),
  }),
);

export type UpdateStageRequest = typeof UpdateStageRequest.Type;

export const UpdateUsageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    usagePlanId: Schema_String,
    keyId: Schema_String,
    patchOperations: optionalKey(
      optionalRestJsonMember(Schema_Array(PatchOperation)),
    ),
  }),
);

export type UpdateUsageRequest = typeof UpdateUsageRequest.Type;

export const UpdateUsagePlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    usagePlanId: Schema_String,
    patchOperations: optionalKey(
      optionalRestJsonMember(Schema_Array(PatchOperation)),
    ),
  }),
);

export type UpdateUsagePlanRequest = typeof UpdateUsagePlanRequest.Type;

export const UpdateVpcLinkRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vpcLinkId: Schema_String,
    patchOperations: optionalKey(
      optionalRestJsonMember(Schema_Array(PatchOperation)),
    ),
  }),
);

export type UpdateVpcLinkRequest = typeof UpdateVpcLinkRequest.Type;

export const PathToMapOfMethodSnapshot = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, MapOfMethodSnapshot).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "PathToMapOfMethodSnapshot",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PathToMapOfMethodSnapshot = typeof PathToMapOfMethodSnapshot.Type;

export const MapOfMethodSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, MethodSetting).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "MapOfMethodSettings",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfMethodSettings = typeof MapOfMethodSettings.Type;

export const JwtIssuerInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    issuer: Schema_String,
    audiences: Schema_Array(Schema_String),
    additionalClaims: optionalKey(
      optionalRestJsonMember(Schema_Array(JwtAdditionalClaim)),
    ),
  }).annotate({ identifier: "JwtIssuerInput" }),
);

export type JwtIssuerInput = typeof JwtIssuerInput.Type;

export const JwtIssuer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    issuer: optionalKey(optionalRestJsonMember(Schema_String)),
    audiences: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    additionalClaims: optionalKey(
      optionalRestJsonMember(Schema_Array(JwtAdditionalClaim)),
    ),
    jwksUri: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "JwtIssuer" }),
);

export type JwtIssuer = typeof JwtIssuer.Type;

export const CreateUsagePlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    apiStages: optionalKey(optionalRestJsonMember(Schema_Array(ApiStage))),
    throttle: optionalKey(optionalRestJsonMember(ThrottleSettings)),
    quota: optionalKey(optionalRestJsonMember(QuotaSettings)),
    tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
  }),
);

export type CreateUsagePlanRequest = typeof CreateUsagePlanRequest.Type;

export const CreateUsagePlanResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      apiStages: optionalKey(optionalRestJsonMember(Schema_Array(ApiStage))),
      throttle: optionalKey(optionalRestJsonMember(ThrottleSettings)),
      quota: optionalKey(optionalRestJsonMember(QuotaSettings)),
      productCode: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    }),
);

export type CreateUsagePlanResponseContent =
  typeof CreateUsagePlanResponseContent.Type;

export const GetUsagePlanResponseContent = CreateUsagePlanResponseContent;

export type GetUsagePlanResponseContent =
  typeof GetUsagePlanResponseContent.Type;

export const UpdateUsagePlanResponseContent = CreateUsagePlanResponseContent;

export type UpdateUsagePlanResponseContent =
  typeof UpdateUsagePlanResponseContent.Type;

export const UsagePlan = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    apiStages: optionalKey(optionalRestJsonMember(Schema_Array(ApiStage))),
    throttle: optionalKey(optionalRestJsonMember(ThrottleSettings)),
    quota: optionalKey(optionalRestJsonMember(QuotaSettings)),
    productCode: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
  }).annotate({ identifier: "UsagePlan" }),
);

export type UsagePlan = typeof UsagePlan.Type;

export const GetDocumentationPartsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      item: optionalKey(
        optionalRestJsonMember(Schema_Array(DocumentationPart)),
      ),
      position: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetDocumentationPartsResponseContent =
  typeof GetDocumentationPartsResponseContent.Type;

export const GetIntegrationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      type: optionalKey(optionalRestJsonMember(IntegrationType)),
      httpMethod: optionalKey(optionalRestJsonMember(Schema_String)),
      uri: optionalKey(optionalRestJsonMember(Schema_String)),
      connectionType: optionalKey(optionalRestJsonMember(ConnectionType)),
      connectionId: optionalKey(optionalRestJsonMember(Schema_String)),
      credentials: optionalKey(optionalRestJsonMember(Schema_String)),
      requestParameters: optionalKey(
        optionalRestJsonMember(MapOfStringToString),
      ),
      requestTemplates: optionalKey(
        optionalRestJsonMember(MapOfStringToString),
      ),
      passthroughBehavior: optionalKey(optionalRestJsonMember(Schema_String)),
      contentHandling: optionalKey(
        optionalRestJsonMember(ContentHandlingStrategy),
      ),
      timeoutInMillis: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      cacheNamespace: optionalKey(optionalRestJsonMember(Schema_String)),
      cacheKeyParameters: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      integrationResponses: optionalKey(
        optionalRestJsonMember(MapOfIntegrationResponse),
      ),
      tlsConfig: optionalKey(optionalRestJsonMember(TlsConfig)),
      responseTransferMode: optionalKey(
        optionalRestJsonMember(ResponseTransferMode),
      ),
      integrationTarget: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetIntegrationResponseContent =
  typeof GetIntegrationResponseContent.Type;

export const PutIntegrationResponseContent = GetIntegrationResponseContent;

export type PutIntegrationResponseContent =
  typeof PutIntegrationResponseContent.Type;

export const UpdateIntegrationResponseContent = GetIntegrationResponseContent;

export type UpdateIntegrationResponseContent =
  typeof UpdateIntegrationResponseContent.Type;

export const Integration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(optionalRestJsonMember(IntegrationType)),
    httpMethod: optionalKey(optionalRestJsonMember(Schema_String)),
    uri: optionalKey(optionalRestJsonMember(Schema_String)),
    connectionType: optionalKey(optionalRestJsonMember(ConnectionType)),
    connectionId: optionalKey(optionalRestJsonMember(Schema_String)),
    credentials: optionalKey(optionalRestJsonMember(Schema_String)),
    requestParameters: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    requestTemplates: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    passthroughBehavior: optionalKey(optionalRestJsonMember(Schema_String)),
    contentHandling: optionalKey(
      optionalRestJsonMember(ContentHandlingStrategy),
    ),
    timeoutInMillis: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    cacheNamespace: optionalKey(optionalRestJsonMember(Schema_String)),
    cacheKeyParameters: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    integrationResponses: optionalKey(
      optionalRestJsonMember(MapOfIntegrationResponse),
    ),
    tlsConfig: optionalKey(optionalRestJsonMember(TlsConfig)),
    responseTransferMode: optionalKey(
      optionalRestJsonMember(ResponseTransferMode),
    ),
    integrationTarget: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Integration" }),
);

export type Integration = typeof Integration.Type;

export const GetDomainNamesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      item: optionalKey(optionalRestJsonMember(Schema_Array(DomainName))),
      position: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetDomainNamesResponseContent =
  typeof GetDomainNamesResponseContent.Type;

export const GetRestApisResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    item: optionalKey(optionalRestJsonMember(Schema_Array(RestApi))),
    position: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetRestApisResponseContent = typeof GetRestApisResponseContent.Type;

export const CreateDeploymentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      createdDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      apiSummary: optionalKey(
        optionalRestJsonMember(PathToMapOfMethodSnapshot),
      ),
    }),
);

export type CreateDeploymentResponseContent =
  typeof CreateDeploymentResponseContent.Type;

export const GetDeploymentResponseContent = CreateDeploymentResponseContent;

export type GetDeploymentResponseContent =
  typeof GetDeploymentResponseContent.Type;

export const UpdateDeploymentResponseContent = CreateDeploymentResponseContent;

export type UpdateDeploymentResponseContent =
  typeof UpdateDeploymentResponseContent.Type;

export const Deployment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    createdDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    apiSummary: optionalKey(optionalRestJsonMember(PathToMapOfMethodSnapshot)),
  }).annotate({ identifier: "Deployment" }),
);

export type Deployment = typeof Deployment.Type;

export const CreateStageResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deploymentId: optionalKey(optionalRestJsonMember(Schema_String)),
    clientCertificateId: optionalKey(optionalRestJsonMember(Schema_String)),
    stageName: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    cacheClusterEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    cacheClusterSize: optionalKey(optionalRestJsonMember(CacheClusterSize)),
    cacheClusterStatus: optionalKey(optionalRestJsonMember(CacheClusterStatus)),
    methodSettings: optionalKey(optionalRestJsonMember(MapOfMethodSettings)),
    variables: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    documentationVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    accessLogSettings: optionalKey(optionalRestJsonMember(AccessLogSettings)),
    canarySettings: optionalKey(optionalRestJsonMember(CanarySettings)),
    tracingEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    webAclArn: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    createdDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type CreateStageResponseContent = typeof CreateStageResponseContent.Type;

export const GetStageResponseContent = CreateStageResponseContent;

export type GetStageResponseContent = typeof GetStageResponseContent.Type;

export const UpdateStageResponseContent = CreateStageResponseContent;

export type UpdateStageResponseContent = typeof UpdateStageResponseContent.Type;

export const Stage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deploymentId: optionalKey(optionalRestJsonMember(Schema_String)),
    clientCertificateId: optionalKey(optionalRestJsonMember(Schema_String)),
    stageName: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    cacheClusterEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    cacheClusterSize: optionalKey(optionalRestJsonMember(CacheClusterSize)),
    cacheClusterStatus: optionalKey(optionalRestJsonMember(CacheClusterStatus)),
    methodSettings: optionalKey(optionalRestJsonMember(MapOfMethodSettings)),
    variables: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    documentationVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    accessLogSettings: optionalKey(optionalRestJsonMember(AccessLogSettings)),
    canarySettings: optionalKey(optionalRestJsonMember(CanarySettings)),
    tracingEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    webAclArn: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    createdDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Stage" }),
);

export type Stage = typeof Stage.Type;

export const JwtConfigurationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    issuers: Schema_Array(JwtIssuerInput),
    defaultAlgorithms: Schema_Array(JwtSigningAlgorithm),
  }).annotate({ identifier: "JwtConfigurationInput" }),
);

export type JwtConfigurationInput = typeof JwtConfigurationInput.Type;

export const JwtConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    issuers: optionalKey(optionalRestJsonMember(Schema_Array(JwtIssuer))),
    defaultAlgorithms: optionalKey(
      optionalRestJsonMember(Schema_Array(JwtSigningAlgorithm)),
    ),
  }).annotate({ identifier: "JwtConfiguration" }),
);

export type JwtConfiguration = typeof JwtConfiguration.Type;

export const GetUsagePlansResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      item: optionalKey(optionalRestJsonMember(Schema_Array(UsagePlan))),
      position: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetUsagePlansResponseContent =
  typeof GetUsagePlansResponseContent.Type;

export const GetMethodResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    httpMethod: optionalKey(optionalRestJsonMember(Schema_String)),
    authorizationType: optionalKey(optionalRestJsonMember(Schema_String)),
    authorizerId: optionalKey(optionalRestJsonMember(Schema_String)),
    apiKeyRequired: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    requestValidatorId: optionalKey(optionalRestJsonMember(Schema_String)),
    operationName: optionalKey(optionalRestJsonMember(Schema_String)),
    requestParameters: optionalKey(
      optionalRestJsonMember(MapOfStringToBoolean),
    ),
    requestModels: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    methodResponses: optionalKey(optionalRestJsonMember(MapOfMethodResponse)),
    methodIntegration: optionalKey(optionalRestJsonMember(Integration)),
    authorizationScopes: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }),
);

export type GetMethodResponseContent = typeof GetMethodResponseContent.Type;

export const PutMethodResponseContent = GetMethodResponseContent;

export type PutMethodResponseContent = typeof PutMethodResponseContent.Type;

export const UpdateMethodResponseContent = GetMethodResponseContent;

export type UpdateMethodResponseContent =
  typeof UpdateMethodResponseContent.Type;

export const Method = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    httpMethod: optionalKey(optionalRestJsonMember(Schema_String)),
    authorizationType: optionalKey(optionalRestJsonMember(Schema_String)),
    authorizerId: optionalKey(optionalRestJsonMember(Schema_String)),
    apiKeyRequired: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    requestValidatorId: optionalKey(optionalRestJsonMember(Schema_String)),
    operationName: optionalKey(optionalRestJsonMember(Schema_String)),
    requestParameters: optionalKey(
      optionalRestJsonMember(MapOfStringToBoolean),
    ),
    requestModels: optionalKey(optionalRestJsonMember(MapOfStringToString)),
    methodResponses: optionalKey(optionalRestJsonMember(MapOfMethodResponse)),
    methodIntegration: optionalKey(optionalRestJsonMember(Integration)),
    authorizationScopes: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "Method" }),
);

export type Method = typeof Method.Type;

export const GetDeploymentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      item: optionalKey(optionalRestJsonMember(Schema_Array(Deployment))),
      position: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetDeploymentsResponseContent =
  typeof GetDeploymentsResponseContent.Type;

export const GetStagesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    item: optionalKey(optionalRestJsonMember(Schema_Array(Stage))),
  }),
);

export type GetStagesResponseContent = typeof GetStagesResponseContent.Type;

export const CreateAuthorizerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    restApiId: Schema_String,
    name: Schema_String,
    type: AuthorizerType,
    providerARNs: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    authType: optionalKey(optionalRestJsonMember(Schema_String)),
    authorizerUri: optionalKey(optionalRestJsonMember(Schema_String)),
    authorizerCredentials: optionalKey(optionalRestJsonMember(Schema_String)),
    identitySource: optionalKey(optionalRestJsonMember(Schema_String)),
    identityValidationExpression: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    authorizerResultTtlInSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    jwtConfiguration: optionalKey(
      optionalRestJsonMember(JwtConfigurationInput),
    ),
  }),
);

export type CreateAuthorizerRequest = typeof CreateAuthorizerRequest.Type;

export const CreateAuthorizerResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      name: optionalKey(optionalRestJsonMember(Schema_String)),
      type: optionalKey(optionalRestJsonMember(AuthorizerType)),
      providerARNs: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      authType: optionalKey(optionalRestJsonMember(Schema_String)),
      authorizerUri: optionalKey(optionalRestJsonMember(Schema_String)),
      authorizerCredentials: optionalKey(optionalRestJsonMember(Schema_String)),
      identitySource: optionalKey(optionalRestJsonMember(Schema_String)),
      identityValidationExpression: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      authorizerResultTtlInSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      jwtConfiguration: optionalKey(optionalRestJsonMember(JwtConfiguration)),
    }),
);

export type CreateAuthorizerResponseContent =
  typeof CreateAuthorizerResponseContent.Type;

export const GetAuthorizerResponseContent = CreateAuthorizerResponseContent;

export type GetAuthorizerResponseContent =
  typeof GetAuthorizerResponseContent.Type;

export const UpdateAuthorizerResponseContent = CreateAuthorizerResponseContent;

export type UpdateAuthorizerResponseContent =
  typeof UpdateAuthorizerResponseContent.Type;

export const Authorizer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    type: optionalKey(optionalRestJsonMember(AuthorizerType)),
    providerARNs: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    authType: optionalKey(optionalRestJsonMember(Schema_String)),
    authorizerUri: optionalKey(optionalRestJsonMember(Schema_String)),
    authorizerCredentials: optionalKey(optionalRestJsonMember(Schema_String)),
    identitySource: optionalKey(optionalRestJsonMember(Schema_String)),
    identityValidationExpression: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    authorizerResultTtlInSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    jwtConfiguration: optionalKey(optionalRestJsonMember(JwtConfiguration)),
  }).annotate({ identifier: "Authorizer" }),
);

export type Authorizer = typeof Authorizer.Type;

export const MapOfMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Method).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "MapOfMethod",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfMethod = typeof MapOfMethod.Type;

export const GetAuthorizersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      item: optionalKey(optionalRestJsonMember(Schema_Array(Authorizer))),
      position: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetAuthorizersResponseContent =
  typeof GetAuthorizersResponseContent.Type;

export const CreateResourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      parentId: optionalKey(optionalRestJsonMember(Schema_String)),
      pathPart: optionalKey(optionalRestJsonMember(Schema_String)),
      path: optionalKey(optionalRestJsonMember(Schema_String)),
      resourceMethods: optionalKey(optionalRestJsonMember(MapOfMethod)),
    }),
);

export type CreateResourceResponseContent =
  typeof CreateResourceResponseContent.Type;

export const GetResourceResponseContent = CreateResourceResponseContent;

export type GetResourceResponseContent = typeof GetResourceResponseContent.Type;

export const UpdateResourceResponseContent = CreateResourceResponseContent;

export type UpdateResourceResponseContent =
  typeof UpdateResourceResponseContent.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    parentId: optionalKey(optionalRestJsonMember(Schema_String)),
    pathPart: optionalKey(optionalRestJsonMember(Schema_String)),
    path: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceMethods: optionalKey(optionalRestJsonMember(MapOfMethod)),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const GetResourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      item: optionalKey(optionalRestJsonMember(Schema_Array(Resource))),
      position: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetResourcesResponseContent =
  typeof GetResourcesResponseContent.Type;
