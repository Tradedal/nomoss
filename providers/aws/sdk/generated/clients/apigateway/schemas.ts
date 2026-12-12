// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[1-5]\\d\\d$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^([1-5]\\d\\d|\\*|\\s*)$", "u")),
);

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const ConflictException = BadRequestException;

export type ConflictException = typeof ConflictException.Type;

export const LimitExceededException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    retryAfterSeconds: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
    Schema.Struct({
      domainName: Schema.String,
      domainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      basePath: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      restApiId: Schema.String,
      stage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type CreateBasePathMappingRequest =
  typeof CreateBasePathMappingRequest.Type;

export const CreateBasePathMappingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      basePath: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      restApiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      stage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type CreateBasePathMappingResponseContent =
  typeof CreateBasePathMappingResponseContent.Type;

export const ServiceUnavailableException = LimitExceededException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const CreateDocumentationVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      restApiId: Schema.String,
      documentationVersion: Schema.String,
      stageName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type CreateDocumentationVersionRequest =
  typeof CreateDocumentationVersionRequest.Type;

export const CreateDocumentationVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      createdDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type CreateDocumentationVersionResponseContent =
  typeof CreateDocumentationVersionResponseContent.Type;

export const CreateModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
    name: Schema.String,
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    schema: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    contentType: Schema.String,
  }),
);

export type CreateModelRequest = typeof CreateModelRequest.Type;

export const CreateModelResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    schema: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    contentType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type CreateModelResponseContent = typeof CreateModelResponseContent.Type;

export const CreateRequestValidatorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      restApiId: Schema.String,
      name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      validateRequestBody: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
      ),
      validateRequestParameters: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
      ),
    }),
);

export type CreateRequestValidatorRequest =
  typeof CreateRequestValidatorRequest.Type;

export const CreateRequestValidatorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      validateRequestBody: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
      ),
      validateRequestParameters: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
      ),
    }),
  );

export type CreateRequestValidatorResponseContent =
  typeof CreateRequestValidatorResponseContent.Type;

export const CreateResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
    parentId: Schema.String,
    pathPart: Schema.String,
  }),
);

export type CreateResourceRequest = typeof CreateResourceRequest.Type;

export const CreateUsagePlanKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    usagePlanId: Schema.String,
    keyId: Schema.String,
    keyType: Schema.String,
  }),
);

export type CreateUsagePlanKeyRequest = typeof CreateUsagePlanKeyRequest.Type;

export const CreateUsagePlanKeyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type CreateUsagePlanKeyResponseContent =
  typeof CreateUsagePlanKeyResponseContent.Type;

export const DeleteApiKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiKey: Schema.String,
  }),
);

export type DeleteApiKeyRequest = typeof DeleteApiKeyRequest.Type;

export const DeleteAuthorizerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
    authorizerId: Schema.String,
  }),
);

export type DeleteAuthorizerRequest = typeof DeleteAuthorizerRequest.Type;

export const DeleteBasePathMappingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      domainName: Schema.String,
      domainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      basePath: Schema.String,
    }),
);

export type DeleteBasePathMappingRequest =
  typeof DeleteBasePathMappingRequest.Type;

export const DeleteClientCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      clientCertificateId: Schema.String,
    }),
);

export type DeleteClientCertificateRequest =
  typeof DeleteClientCertificateRequest.Type;

export const DeleteDeploymentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
    deploymentId: Schema.String,
  }),
);

export type DeleteDeploymentRequest = typeof DeleteDeploymentRequest.Type;

export const DeleteDocumentationPartRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      restApiId: Schema.String,
      documentationPartId: Schema.String,
    }),
);

export type DeleteDocumentationPartRequest =
  typeof DeleteDocumentationPartRequest.Type;

export const DeleteDocumentationVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      restApiId: Schema.String,
      documentationVersion: Schema.String,
    }),
  );

export type DeleteDocumentationVersionRequest =
  typeof DeleteDocumentationVersionRequest.Type;

export const DeleteDomainNameRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    domainName: Schema.String,
    domainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type DeleteDomainNameRequest = typeof DeleteDomainNameRequest.Type;

export const DeleteDomainNameAccessAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      domainNameAccessAssociationArn: Schema.String,
    }),
  );

export type DeleteDomainNameAccessAssociationRequest =
  typeof DeleteDomainNameAccessAssociationRequest.Type;

export const DeleteIntegrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
    resourceId: Schema.String,
    httpMethod: Schema.String,
  }),
);

export type DeleteIntegrationRequest = typeof DeleteIntegrationRequest.Type;

export const DeleteIntegrationResponseRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      restApiId: Schema.String,
      resourceId: Schema.String,
      httpMethod: Schema.String,
      statusCode: Schema.String.check(schemaPattern),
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
  Schema.Struct({
    restApiId: Schema.String,
    modelName: Schema.String,
  }),
);

export type DeleteModelRequest = typeof DeleteModelRequest.Type;

export const DeleteRequestValidatorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      restApiId: Schema.String,
      requestValidatorId: Schema.String,
    }),
);

export type DeleteRequestValidatorRequest =
  typeof DeleteRequestValidatorRequest.Type;

export const DeleteResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
    resourceId: Schema.String,
  }),
);

export type DeleteResourceRequest = typeof DeleteResourceRequest.Type;

export const DeleteRestApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
  }),
);

export type DeleteRestApiRequest = typeof DeleteRestApiRequest.Type;

export const DeleteStageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
    stageName: Schema.String,
  }),
);

export type DeleteStageRequest = typeof DeleteStageRequest.Type;

export const DeleteUsagePlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    usagePlanId: Schema.String,
  }),
);

export type DeleteUsagePlanRequest = typeof DeleteUsagePlanRequest.Type;

export const DeleteUsagePlanKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    usagePlanId: Schema.String,
    keyId: Schema.String,
  }),
);

export type DeleteUsagePlanKeyRequest = typeof DeleteUsagePlanKeyRequest.Type;

export const DeleteVpcLinkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    vpcLinkId: Schema.String,
  }),
);

export type DeleteVpcLinkRequest = typeof DeleteVpcLinkRequest.Type;

export const FlushStageAuthorizersCacheRequest = DeleteStageRequest;

export type FlushStageAuthorizersCacheRequest =
  typeof FlushStageAuthorizersCacheRequest.Type;

export const FlushStageCacheRequest = DeleteStageRequest;

export type FlushStageCacheRequest = typeof FlushStageCacheRequest.Type;

export const GetAccountRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.Never),
);

export type GetAccountRequest = typeof GetAccountRequest.Type;

export const GetApiKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiKey: Schema.String,
    includeValue: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  }),
);

export type GetApiKeyRequest = typeof GetApiKeyRequest.Type;

export const GetApiKeysRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    limit: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    nameQuery: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    customerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    includeValues: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  }),
);

export type GetApiKeysRequest = typeof GetApiKeysRequest.Type;

export const GetAuthorizerRequest = DeleteAuthorizerRequest;

export type GetAuthorizerRequest = typeof GetAuthorizerRequest.Type;

export const GetAuthorizersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
    position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    limit: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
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
  Schema.Struct({
    domainName: Schema.String,
    domainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    limit: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }),
);

export type GetBasePathMappingsRequest = typeof GetBasePathMappingsRequest.Type;

export const GetClientCertificateRequest = DeleteClientCertificateRequest;

export type GetClientCertificateRequest =
  typeof GetClientCertificateRequest.Type;

export const GetClientCertificatesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      limit: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }),
);

export type GetClientCertificatesRequest =
  typeof GetClientCertificatesRequest.Type;

export const GetDeploymentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
    deploymentId: Schema.String,
    embed: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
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
  Schema.Struct({
    contentType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    contentDisposition: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    body: Schema.optionalKey(
      Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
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
  Schema.Struct({
    restApiId: Schema.String,
    modelName: Schema.String,
    flatten: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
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
    Schema.Struct({
      value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
  Schema.Struct({
    restApiId: Schema.String,
    resourceId: Schema.String,
    embed: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
  }),
);

export type GetResourceRequest = typeof GetResourceRequest.Type;

export const GetResourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
    position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    limit: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    embed: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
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
  Schema.Struct({
    id: Schema.String,
  }),
);

export type GetSdkTypeRequest = typeof GetSdkTypeRequest.Type;

export const GetSdkTypesRequest = GetClientCertificatesRequest;

export type GetSdkTypesRequest = typeof GetSdkTypesRequest.Type;

export const GetStageRequest = DeleteStageRequest;

export type GetStageRequest = typeof GetStageRequest.Type;

export const GetStagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
    deploymentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type GetStagesRequest = typeof GetStagesRequest.Type;

export const GetTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: Schema.String,
    position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    limit: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }),
);

export type GetTagsRequest = typeof GetTagsRequest.Type;

export const GetUsageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    usagePlanId: Schema.String,
    keyId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    startDate: Schema.String,
    endDate: Schema.String,
    position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    limit: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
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
  Schema.Struct({
    usagePlanId: Schema.String,
    position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    limit: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    nameQuery: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type GetUsagePlanKeysRequest = typeof GetUsagePlanKeysRequest.Type;

export const GetUsagePlansRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    keyId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    limit: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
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
    Schema.Struct({
      ids: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      warnings: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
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
    Schema.Struct({
      domainNameAccessAssociationArn: Schema.String,
      domainNameArn: Schema.String,
    }),
  );

export type RejectDomainNameAccessAssociationRequest =
  typeof RejectDomainNameAccessAssociationRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: Schema.String,
    tagKeys: Schema.Array(Schema.String),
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
  Schema.Struct({
    restApiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    stageName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "StageKey" }),
);

export type StageKey = typeof StageKey.Type;

export const MapOfStringToString = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "MapOfStringToString",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfStringToString = typeof MapOfStringToString.Type;

export const AuthorizerType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "AuthorizerType" }),
);

export type AuthorizerType = typeof AuthorizerType.Type;

export const CacheClusterSize = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "CacheClusterSize" }),
);

export type CacheClusterSize = typeof CacheClusterSize.Type;

export const SecurityPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "SecurityPolicy" }),
);

export type SecurityPolicy = typeof SecurityPolicy.Type;

export const EndpointAccessMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "EndpointAccessMode" }),
);

export type EndpointAccessMode = typeof EndpointAccessMode.Type;

export const MutualTlsAuthenticationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      truststoreUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      truststoreVersion: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }).annotate({ identifier: "MutualTlsAuthenticationInput" }),
);

export type MutualTlsAuthenticationInput =
  typeof MutualTlsAuthenticationInput.Type;

export const RoutingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "RoutingMode" }),
);

export type RoutingMode = typeof RoutingMode.Type;

export const DomainNameStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "DomainNameStatus" }),
);

export type DomainNameStatus = typeof DomainNameStatus.Type;

export const MutualTlsAuthentication = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    truststoreUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    truststoreVersion: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    truststoreWarnings: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
  }).annotate({ identifier: "MutualTlsAuthentication" }),
);

export type MutualTlsAuthentication = typeof MutualTlsAuthentication.Type;

export const AccessAssociationSourceType = /* @__PURE__ */ initializeSchema(
  () => Schema.String.annotate({ identifier: "AccessAssociationSourceType" }),
);

export type AccessAssociationSourceType =
  typeof AccessAssociationSourceType.Type;

export const ApiKeySourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ApiKeySourceType" }),
);

export type ApiKeySourceType = typeof ApiKeySourceType.Type;

export const ApiStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ApiStatus" }),
);

export type ApiStatus = typeof ApiStatus.Type;

export const CacheClusterStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "CacheClusterStatus" }),
);

export type CacheClusterStatus = typeof CacheClusterStatus.Type;

export const AccessLogSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    format: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    destinationArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "AccessLogSettings" }),
);

export type AccessLogSettings = typeof AccessLogSettings.Type;

export const ThrottleSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    burstLimit: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    rateLimit: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double", default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }).annotate({ identifier: "ThrottleSettings" }),
);

export type ThrottleSettings = typeof ThrottleSettings.Type;

export const VpcLinkStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "VpcLinkStatus" }),
);

export type VpcLinkStatus = typeof VpcLinkStatus.Type;

export const GatewayResponseType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "GatewayResponseType" }),
);

export type GatewayResponseType = typeof GatewayResponseType.Type;

export const BasePathMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    basePath: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    restApiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    stage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "BasePathMapping" }),
);

export type BasePathMapping = typeof BasePathMapping.Type;

export const DocumentationPartType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "DocumentationPartType" }),
);

export type DocumentationPartType = typeof DocumentationPartType.Type;

export const LocationStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "LocationStatusType" }),
);

export type LocationStatusType = typeof LocationStatusType.Type;

export const DocumentationVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    createdDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "DocumentationVersion" }),
);

export type DocumentationVersion = typeof DocumentationVersion.Type;

export const ResourceOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ResourceOwner" }),
);

export type ResourceOwner = typeof ResourceOwner.Type;

export const IntegrationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "IntegrationType" }),
);

export type IntegrationType = typeof IntegrationType.Type;

export const ConnectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ConnectionType" }),
);

export type ConnectionType = typeof ConnectionType.Type;

export const ContentHandlingStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ContentHandlingStrategy" }),
);

export type ContentHandlingStrategy = typeof ContentHandlingStrategy.Type;

export const TlsConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    insecureSkipVerification: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "TlsConfig" }),
);

export type TlsConfig = typeof TlsConfig.Type;

export const ResponseTransferMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ResponseTransferMode" }),
);

export type ResponseTransferMode = typeof ResponseTransferMode.Type;

export const MapOfStringToBoolean = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.Boolean).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "MapOfStringToBoolean",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfStringToBoolean = typeof MapOfStringToBoolean.Type;

export const Model = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    schema: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    contentType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "Model" }),
);

export type Model = typeof Model.Type;

export const RequestValidator = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    validateRequestBody: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    validateRequestParameters: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "RequestValidator" }),
);

export type RequestValidator = typeof RequestValidator.Type;

export const SdkConfigurationProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    friendlyName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    required: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    defaultValue: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "SdkConfigurationProperty" }),
);

export type SdkConfigurationProperty = typeof SdkConfigurationProperty.Type;

export const MapOfKeyUsages = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Array(
      Schema.Array(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  ).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "MapOfKeyUsages",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfKeyUsages = typeof MapOfKeyUsages.Type;

export const UsagePlanKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    type: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "UsagePlanKey" }),
);

export type UsagePlanKey = typeof UsagePlanKey.Type;

export const ApiKeysFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ApiKeysFormat" }),
);

export type ApiKeysFormat = typeof ApiKeysFormat.Type;

export const PutMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "PutMode" }),
);

export type PutMode = typeof PutMode.Type;

export const MapOfStringToList = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.Array(Schema.String)).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "MapOfStringToList",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfStringToList = typeof MapOfStringToList.Type;

export const EndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "EndpointType" }),
);

export type EndpointType = typeof EndpointType.Type;

export const IpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "IpAddressType" }),
);

export type IpAddressType = typeof IpAddressType.Type;

export const QuotaPeriodType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "QuotaPeriodType" }),
);

export type QuotaPeriodType = typeof QuotaPeriodType.Type;

export const Op = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "Op" }),
);

export type Op = typeof Op.Type;

export const MethodSnapshot = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    authorizationType: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    apiKeyRequired: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "MethodSnapshot" }),
);

export type MethodSnapshot = typeof MethodSnapshot.Type;

export const UnauthorizedCacheControlHeaderStrategy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.annotate({
      identifier: "UnauthorizedCacheControlHeaderStrategy",
    }),
  );

export type UnauthorizedCacheControlHeaderStrategy =
  typeof UnauthorizedCacheControlHeaderStrategy.Type;

export const CreateApiKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    enabled: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    generateDistinctId: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    stageKeys: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(StageKey)),
    ),
    customerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  }),
);

export type CreateApiKeyRequest = typeof CreateApiKeyRequest.Type;

export const CreateApiKeyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      customerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      enabled: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
      ),
      createdDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      lastUpdatedDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      stageKeys: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
    }),
);

export type CreateApiKeyResponseContent =
  typeof CreateApiKeyResponseContent.Type;

export const CreateVpcLinkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.String,
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    targetArns: Schema.Array(Schema.String),
    tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  }),
);

export type CreateVpcLinkRequest = typeof CreateVpcLinkRequest.Type;

export const GenerateClientCertificateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
    }),
  );

export type GenerateClientCertificateRequest =
  typeof GenerateClientCertificateRequest.Type;

export const GenerateClientCertificateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      clientCertificateId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      pemEncodedCertificate: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      createdDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      expirationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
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
  Schema.Struct({
    restApiId: Schema.String,
    stageName: Schema.String,
    exportType: Schema.String,
    parameters: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
    accepts: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type GetExportRequest = typeof GetExportRequest.Type;

export const GetSdkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
    stageName: Schema.String,
    sdkType: Schema.String,
    parameters: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  }),
);

export type GetSdkRequest = typeof GetSdkRequest.Type;

export const GetTagsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  }),
);

export type GetTagsResponseContent = typeof GetTagsResponseContent.Type;

export const ImportRestApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    failOnWarnings: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    parameters: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
    body: Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
  }),
);

export type ImportRestApiRequest = typeof ImportRestApiRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: Schema.String,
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
  Schema.Struct({
    percentTraffic: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double", default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    stageVariableOverrides: Schema.optionalKey(
      optionalRestJsonMember(MapOfStringToString),
    ),
    useStageCache: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "DeploymentCanarySettings" }),
);

export type DeploymentCanarySettings = typeof DeploymentCanarySettings.Type;

export const CanarySettings = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    percentTraffic: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double", default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    deploymentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    stageVariableOverrides: Schema.optionalKey(
      optionalRestJsonMember(MapOfStringToString),
    ),
    useStageCache: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "CanarySettings" }),
);

export type CanarySettings = typeof CanarySettings.Type;

export const ApiKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    customerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    enabled: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    createdDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    lastUpdatedDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    stageKeys: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  }).annotate({ identifier: "ApiKey" }),
);

export type ApiKey = typeof ApiKey.Type;

export const ClientCertificate = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    clientCertificateId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    pemEncodedCertificate: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    createdDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    expirationDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  }).annotate({ identifier: "ClientCertificate" }),
);

export type ClientCertificate = typeof ClientCertificate.Type;

export const CreateAuthorizerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
    name: Schema.String,
    type: AuthorizerType,
    providerARNs: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    authType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    authorizerUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    authorizerCredentials: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    identitySource: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    identityValidationExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    authorizerResultTtlInSeconds: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }),
);

export type CreateAuthorizerRequest = typeof CreateAuthorizerRequest.Type;

export const CreateAuthorizerResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      type: Schema.optionalKey(optionalRestJsonMember(AuthorizerType)),
      providerARNs: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      authType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      authorizerUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      authorizerCredentials: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      identitySource: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      identityValidationExpression: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      authorizerResultTtlInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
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
  Schema.Struct({
    id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    type: Schema.optionalKey(optionalRestJsonMember(AuthorizerType)),
    providerARNs: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    authType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    authorizerUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    authorizerCredentials: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    identitySource: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    identityValidationExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    authorizerResultTtlInSeconds: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }).annotate({ identifier: "Authorizer" }),
);

export type Authorizer = typeof Authorizer.Type;

export const CreateDomainNameAccessAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      domainNameArn: Schema.String,
      accessAssociationSourceType: AccessAssociationSourceType,
      accessAssociationSource: Schema.String,
      tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
    }),
  );

export type CreateDomainNameAccessAssociationRequest =
  typeof CreateDomainNameAccessAssociationRequest.Type;

export const CreateDomainNameAccessAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      domainNameAccessAssociationArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      domainNameArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      accessAssociationSourceType: Schema.optionalKey(
        optionalRestJsonMember(AccessAssociationSourceType),
      ),
      accessAssociationSource: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
    }),
  );

export type CreateDomainNameAccessAssociationResponseContent =
  typeof CreateDomainNameAccessAssociationResponseContent.Type;

export const DomainNameAccessAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      domainNameAccessAssociationArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      domainNameArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      accessAssociationSourceType: Schema.optionalKey(
        optionalRestJsonMember(AccessAssociationSourceType),
      ),
      accessAssociationSource: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
    }).annotate({ identifier: "DomainNameAccessAssociation" }),
);

export type DomainNameAccessAssociation =
  typeof DomainNameAccessAssociation.Type;

export const GetAccountResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cloudwatchRoleArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    throttleSettings: Schema.optionalKey(
      optionalRestJsonMember(ThrottleSettings),
    ),
    features: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    apiKeyVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type GetAccountResponseContent = typeof GetAccountResponseContent.Type;

export const UpdateAccountResponseContent = GetAccountResponseContent;

export type UpdateAccountResponseContent =
  typeof UpdateAccountResponseContent.Type;

export const MapOfApiStageThrottleSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(Schema.String, ThrottleSettings).check(
      Schema.isPropertyNames(Schema.String).annotate({
        identifier: "MapOfApiStageThrottleSettings",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type MapOfApiStageThrottleSettings =
  typeof MapOfApiStageThrottleSettings.Type;

export const CreateVpcLinkResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      targetArns: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      status: Schema.optionalKey(optionalRestJsonMember(VpcLinkStatus)),
      statusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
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
  Schema.Struct({
    id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    targetArns: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    status: Schema.optionalKey(optionalRestJsonMember(VpcLinkStatus)),
    statusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  }).annotate({ identifier: "VpcLink" }),
);

export type VpcLink = typeof VpcLink.Type;

export const DeleteGatewayResponseRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      restApiId: Schema.String,
      responseType: GatewayResponseType,
    }),
);

export type DeleteGatewayResponseRequest =
  typeof DeleteGatewayResponseRequest.Type;

export const GetGatewayResponseRequest = DeleteGatewayResponseRequest;

export type GetGatewayResponseRequest = typeof GetGatewayResponseRequest.Type;

export const GetGatewayResponseResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      responseType: Schema.optionalKey(
        optionalRestJsonMember(GatewayResponseType),
      ),
      statusCode: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern)),
      ),
      responseParameters: Schema.optionalKey(
        optionalRestJsonMember(MapOfStringToString),
      ),
      responseTemplates: Schema.optionalKey(
        optionalRestJsonMember(MapOfStringToString),
      ),
      defaultResponse: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
      ),
    }),
  );

export type GetGatewayResponseResponseContent =
  typeof GetGatewayResponseResponseContent.Type;

export const PutGatewayResponseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
    responseType: GatewayResponseType,
    statusCode: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern)),
    ),
    responseParameters: Schema.optionalKey(
      optionalRestJsonMember(MapOfStringToString),
    ),
    responseTemplates: Schema.optionalKey(
      optionalRestJsonMember(MapOfStringToString),
    ),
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
  Schema.Struct({
    responseType: Schema.optionalKey(
      optionalRestJsonMember(GatewayResponseType),
    ),
    statusCode: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern)),
    ),
    responseParameters: Schema.optionalKey(
      optionalRestJsonMember(MapOfStringToString),
    ),
    responseTemplates: Schema.optionalKey(
      optionalRestJsonMember(MapOfStringToString),
    ),
    defaultResponse: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "GatewayResponse" }),
);

export type GatewayResponse = typeof GatewayResponse.Type;

export const GetBasePathMappingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      item: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(BasePathMapping)),
      ),
      position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type GetBasePathMappingsResponseContent =
  typeof GetBasePathMappingsResponseContent.Type;

export const DocumentationPartLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: DocumentationPartType,
    path: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    method: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    statusCode: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern_2)),
    ),
    name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "DocumentationPartLocation" }),
);

export type DocumentationPartLocation = typeof DocumentationPartLocation.Type;

export const GetDocumentationPartsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      restApiId: Schema.String,
      type: Schema.optionalKey(optionalRestJsonMember(DocumentationPartType)),
      nameQuery: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      path: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      limit: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      locationStatus: Schema.optionalKey(
        optionalRestJsonMember(LocationStatusType),
      ),
    }),
);

export type GetDocumentationPartsRequest =
  typeof GetDocumentationPartsRequest.Type;

export const GetDocumentationVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      item: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(DocumentationVersion)),
      ),
      position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type GetDocumentationVersionsResponseContent =
  typeof GetDocumentationVersionsResponseContent.Type;

export const GetDomainNameAccessAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      limit: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      resourceOwner: Schema.optionalKey(optionalRestJsonMember(ResourceOwner)),
    }),
  );

export type GetDomainNameAccessAssociationsRequest =
  typeof GetDomainNameAccessAssociationsRequest.Type;

export const GetDomainNamesRequest = GetDomainNameAccessAssociationsRequest;

export type GetDomainNamesRequest = typeof GetDomainNamesRequest.Type;

export const GetIntegrationResponseResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      statusCode: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern)),
      ),
      selectionPattern: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      responseParameters: Schema.optionalKey(
        optionalRestJsonMember(MapOfStringToString),
      ),
      responseTemplates: Schema.optionalKey(
        optionalRestJsonMember(MapOfStringToString),
      ),
      contentHandling: Schema.optionalKey(
        optionalRestJsonMember(ContentHandlingStrategy),
      ),
    }),
  );

export type GetIntegrationResponseResponseContent =
  typeof GetIntegrationResponseResponseContent.Type;

export const PutIntegrationResponseRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      restApiId: Schema.String,
      resourceId: Schema.String,
      httpMethod: Schema.String,
      statusCode: Schema.String.check(schemaPattern),
      selectionPattern: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      responseParameters: Schema.optionalKey(
        optionalRestJsonMember(MapOfStringToString),
      ),
      responseTemplates: Schema.optionalKey(
        optionalRestJsonMember(MapOfStringToString),
      ),
      contentHandling: Schema.optionalKey(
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
  Schema.Struct({
    statusCode: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern)),
    ),
    selectionPattern: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    responseParameters: Schema.optionalKey(
      optionalRestJsonMember(MapOfStringToString),
    ),
    responseTemplates: Schema.optionalKey(
      optionalRestJsonMember(MapOfStringToString),
    ),
    contentHandling: Schema.optionalKey(
      optionalRestJsonMember(ContentHandlingStrategy),
    ),
  }).annotate({ identifier: "IntegrationResponse" }),
);

export type IntegrationResponse = typeof IntegrationResponse.Type;

export const PutIntegrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
    resourceId: Schema.String,
    requestHttpMethod: Schema.String,
    type: IntegrationType,
    httpMethod: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    uri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    connectionType: Schema.optionalKey(optionalRestJsonMember(ConnectionType)),
    connectionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    credentials: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    requestParameters: Schema.optionalKey(
      optionalRestJsonMember(MapOfStringToString),
    ),
    requestTemplates: Schema.optionalKey(
      optionalRestJsonMember(MapOfStringToString),
    ),
    passthroughBehavior: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    cacheNamespace: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    cacheKeyParameters: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    contentHandling: Schema.optionalKey(
      optionalRestJsonMember(ContentHandlingStrategy),
    ),
    timeoutInMillis: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    tlsConfig: Schema.optionalKey(optionalRestJsonMember(TlsConfig)),
    responseTransferMode: Schema.optionalKey(
      optionalRestJsonMember(ResponseTransferMode),
    ),
    integrationTarget: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
  }),
);

export type PutIntegrationRequest = typeof PutIntegrationRequest.Type;

export const GetMethodResponseResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      statusCode: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.check(schemaPattern)),
      ),
      responseParameters: Schema.optionalKey(
        optionalRestJsonMember(MapOfStringToBoolean),
      ),
      responseModels: Schema.optionalKey(
        optionalRestJsonMember(MapOfStringToString),
      ),
    }),
  );

export type GetMethodResponseResponseContent =
  typeof GetMethodResponseResponseContent.Type;

export const PutMethodRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
    resourceId: Schema.String,
    httpMethod: Schema.String,
    authorizationType: Schema.String,
    authorizerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    apiKeyRequired: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    operationName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    requestParameters: Schema.optionalKey(
      optionalRestJsonMember(MapOfStringToBoolean),
    ),
    requestModels: Schema.optionalKey(
      optionalRestJsonMember(MapOfStringToString),
    ),
    requestValidatorId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    authorizationScopes: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
  }),
);

export type PutMethodRequest = typeof PutMethodRequest.Type;

export const PutMethodResponseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
    resourceId: Schema.String,
    httpMethod: Schema.String,
    statusCode: Schema.String.check(schemaPattern),
    responseParameters: Schema.optionalKey(
      optionalRestJsonMember(MapOfStringToBoolean),
    ),
    responseModels: Schema.optionalKey(
      optionalRestJsonMember(MapOfStringToString),
    ),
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
  Schema.Struct({
    statusCode: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.check(schemaPattern)),
    ),
    responseParameters: Schema.optionalKey(
      optionalRestJsonMember(MapOfStringToBoolean),
    ),
    responseModels: Schema.optionalKey(
      optionalRestJsonMember(MapOfStringToString),
    ),
  }).annotate({ identifier: "MethodResponse" }),
);

export type MethodResponse = typeof MethodResponse.Type;

export const GetModelsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    item: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Model))),
    position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type GetModelsResponseContent = typeof GetModelsResponseContent.Type;

export const GetRequestValidatorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      item: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(RequestValidator)),
      ),
      position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type GetRequestValidatorsResponseContent =
  typeof GetRequestValidatorsResponseContent.Type;

export const GetSdkTypeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    friendlyName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    configurationProperties: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(SdkConfigurationProperty)),
    ),
  }),
);

export type GetSdkTypeResponseContent = typeof GetSdkTypeResponseContent.Type;

export const SdkType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    friendlyName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    configurationProperties: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(SdkConfigurationProperty)),
    ),
  }).annotate({ identifier: "SdkType" }),
);

export type SdkType = typeof SdkType.Type;

export const GetUsageResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    usagePlanId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    startDate: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    endDate: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    values: Schema.optionalKey(optionalRestJsonMember(MapOfKeyUsages)),
    position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type GetUsageResponseContent = typeof GetUsageResponseContent.Type;

export const UpdateUsageResponseContent = GetUsageResponseContent;

export type UpdateUsageResponseContent = typeof UpdateUsageResponseContent.Type;

export const GetUsagePlanKeysResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      item: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(UsagePlanKey)),
      ),
      position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type GetUsagePlanKeysResponseContent =
  typeof GetUsagePlanKeysResponseContent.Type;

export const ImportApiKeysRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    body: Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
    format: ApiKeysFormat,
    failOnWarnings: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
  }),
);

export type ImportApiKeysRequest = typeof ImportApiKeysRequest.Type;

export const ImportDocumentationPartsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      restApiId: Schema.String,
      mode: Schema.optionalKey(optionalRestJsonMember(PutMode)),
      failOnWarnings: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
      ),
      body: Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
    }),
);

export type ImportDocumentationPartsRequest =
  typeof ImportDocumentationPartsRequest.Type;

export const PutRestApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
    mode: Schema.optionalKey(optionalRestJsonMember(PutMode)),
    failOnWarnings: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    parameters: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
    body: Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
  }),
);

export type PutRestApiRequest = typeof PutRestApiRequest.Type;

export const TestInvokeAuthorizerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      restApiId: Schema.String,
      authorizerId: Schema.String,
      headers: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
      multiValueHeaders: Schema.optionalKey(
        optionalRestJsonMember(MapOfStringToList),
      ),
      pathWithQueryString: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      body: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      stageVariables: Schema.optionalKey(
        optionalRestJsonMember(MapOfStringToString),
      ),
      additionalContext: Schema.optionalKey(
        optionalRestJsonMember(MapOfStringToString),
      ),
    }),
);

export type TestInvokeAuthorizerRequest =
  typeof TestInvokeAuthorizerRequest.Type;

export const TestInvokeAuthorizerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      clientStatus: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      log: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      latency: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      principalId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      authorization: Schema.optionalKey(
        optionalRestJsonMember(MapOfStringToList),
      ),
      claims: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
    }),
  );

export type TestInvokeAuthorizerResponseContent =
  typeof TestInvokeAuthorizerResponseContent.Type;

export const TestInvokeMethodRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
    resourceId: Schema.String,
    httpMethod: Schema.String,
    pathWithQueryString: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    body: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    headers: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
    multiValueHeaders: Schema.optionalKey(
      optionalRestJsonMember(MapOfStringToList),
    ),
    clientCertificateId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    stageVariables: Schema.optionalKey(
      optionalRestJsonMember(MapOfStringToString),
    ),
  }),
);

export type TestInvokeMethodRequest = typeof TestInvokeMethodRequest.Type;

export const TestInvokeMethodResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      status: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      body: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      headers: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
      multiValueHeaders: Schema.optionalKey(
        optionalRestJsonMember(MapOfStringToList),
      ),
      log: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      latency: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }),
);

export type TestInvokeMethodResponseContent =
  typeof TestInvokeMethodResponseContent.Type;

export const EndpointConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    types: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(EndpointType)),
    ),
    ipAddressType: Schema.optionalKey(optionalRestJsonMember(IpAddressType)),
    vpcEndpointIds: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
  }).annotate({ identifier: "EndpointConfiguration" }),
);

export type EndpointConfiguration = typeof EndpointConfiguration.Type;

export const QuotaSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    limit: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    offset: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    period: Schema.optionalKey(optionalRestJsonMember(QuotaPeriodType)),
  }).annotate({ identifier: "QuotaSettings" }),
);

export type QuotaSettings = typeof QuotaSettings.Type;

export const PatchOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    op: Schema.optionalKey(optionalRestJsonMember(Op)),
    path: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    from: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "PatchOperation" }),
);

export type PatchOperation = typeof PatchOperation.Type;

export const MapOfMethodSnapshot = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, MethodSnapshot).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "MapOfMethodSnapshot",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfMethodSnapshot = typeof MapOfMethodSnapshot.Type;

export const MethodSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    metricsEnabled: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    loggingLevel: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    dataTraceEnabled: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    throttlingBurstLimit: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    throttlingRateLimit: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double", default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    cachingEnabled: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    cacheTtlInSeconds: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    cacheDataEncrypted: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    requireAuthorizationForCacheControl: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    unauthorizedCacheControlHeaderStrategy: Schema.optionalKey(
      optionalRestJsonMember(UnauthorizedCacheControlHeaderStrategy),
    ),
  }).annotate({ identifier: "MethodSetting" }),
);

export type MethodSetting = typeof MethodSetting.Type;

export const CreateDeploymentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
    stageName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    stageDescription: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    cacheClusterEnabled: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    cacheClusterSize: Schema.optionalKey(
      optionalRestJsonMember(CacheClusterSize),
    ),
    variables: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
    canarySettings: Schema.optionalKey(
      optionalRestJsonMember(DeploymentCanarySettings),
    ),
    tracingEnabled: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  }),
);

export type CreateDeploymentRequest = typeof CreateDeploymentRequest.Type;

export const CreateStageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
    stageName: Schema.String,
    deploymentId: Schema.String,
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    cacheClusterEnabled: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    cacheClusterSize: Schema.optionalKey(
      optionalRestJsonMember(CacheClusterSize),
    ),
    variables: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
    documentationVersion: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    canarySettings: Schema.optionalKey(optionalRestJsonMember(CanarySettings)),
    tracingEnabled: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  }),
);

export type CreateStageRequest = typeof CreateStageRequest.Type;

export const GetApiKeysResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    warnings: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    item: Schema.optionalKey(optionalRestJsonMember(Schema.Array(ApiKey))),
    position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type GetApiKeysResponseContent = typeof GetApiKeysResponseContent.Type;

export const GetClientCertificatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      item: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(ClientCertificate)),
      ),
      position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type GetClientCertificatesResponseContent =
  typeof GetClientCertificatesResponseContent.Type;

export const GetAuthorizersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      item: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Authorizer)),
      ),
      position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type GetAuthorizersResponseContent =
  typeof GetAuthorizersResponseContent.Type;

export const GetDomainNameAccessAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      item: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(DomainNameAccessAssociation)),
      ),
      position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type GetDomainNameAccessAssociationsResponseContent =
  typeof GetDomainNameAccessAssociationsResponseContent.Type;

export const ApiStage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    stage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    throttle: Schema.optionalKey(
      optionalRestJsonMember(MapOfApiStageThrottleSettings),
    ),
  }).annotate({ identifier: "ApiStage" }),
);

export type ApiStage = typeof ApiStage.Type;

export const GetVpcLinksResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    item: Schema.optionalKey(optionalRestJsonMember(Schema.Array(VpcLink))),
    position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type GetVpcLinksResponseContent = typeof GetVpcLinksResponseContent.Type;

export const GetGatewayResponsesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      item: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(GatewayResponse)),
      ),
      position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type GetGatewayResponsesResponseContent =
  typeof GetGatewayResponsesResponseContent.Type;

export const CreateDocumentationPartRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      restApiId: Schema.String,
      location: DocumentationPartLocation,
      properties: Schema.String,
    }),
);

export type CreateDocumentationPartRequest =
  typeof CreateDocumentationPartRequest.Type;

export const CreateDocumentationPartResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      location: Schema.optionalKey(
        optionalRestJsonMember(DocumentationPartLocation),
      ),
      properties: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
  Schema.Struct({
    id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    location: Schema.optionalKey(
      optionalRestJsonMember(DocumentationPartLocation),
    ),
    properties: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "DocumentationPart" }),
);

export type DocumentationPart = typeof DocumentationPart.Type;

export const MapOfIntegrationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, IntegrationResponse).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "MapOfIntegrationResponse",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfIntegrationResponse = typeof MapOfIntegrationResponse.Type;

export const MapOfMethodResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, MethodResponse).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "MapOfMethodResponse",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfMethodResponse = typeof MapOfMethodResponse.Type;

export const GetSdkTypesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    item: Schema.optionalKey(optionalRestJsonMember(Schema.Array(SdkType))),
  }),
);

export type GetSdkTypesResponseContent = typeof GetSdkTypesResponseContent.Type;

export const CreateDomainNameRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    domainName: Schema.String,
    certificateName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    certificateBody: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    certificatePrivateKey: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    certificateChain: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    certificateArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    regionalCertificateName: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    regionalCertificateArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    endpointConfiguration: Schema.optionalKey(
      optionalRestJsonMember(EndpointConfiguration),
    ),
    tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
    securityPolicy: Schema.optionalKey(optionalRestJsonMember(SecurityPolicy)),
    endpointAccessMode: Schema.optionalKey(
      optionalRestJsonMember(EndpointAccessMode),
    ),
    mutualTlsAuthentication: Schema.optionalKey(
      optionalRestJsonMember(MutualTlsAuthenticationInput),
    ),
    ownershipVerificationCertificateArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    routingMode: Schema.optionalKey(optionalRestJsonMember(RoutingMode)),
  }),
);

export type CreateDomainNameRequest = typeof CreateDomainNameRequest.Type;

export const CreateDomainNameResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      domainName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      domainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      domainNameArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      certificateName: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      certificateArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      certificateUploadDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      regionalDomainName: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      regionalHostedZoneId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      regionalCertificateName: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      regionalCertificateArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      distributionDomainName: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      distributionHostedZoneId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      endpointConfiguration: Schema.optionalKey(
        optionalRestJsonMember(EndpointConfiguration),
      ),
      domainNameStatus: Schema.optionalKey(
        optionalRestJsonMember(DomainNameStatus),
      ),
      domainNameStatusMessage: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      securityPolicy: Schema.optionalKey(
        optionalRestJsonMember(SecurityPolicy),
      ),
      endpointAccessMode: Schema.optionalKey(
        optionalRestJsonMember(EndpointAccessMode),
      ),
      tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
      mutualTlsAuthentication: Schema.optionalKey(
        optionalRestJsonMember(MutualTlsAuthentication),
      ),
      ownershipVerificationCertificateArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      managementPolicy: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      routingMode: Schema.optionalKey(optionalRestJsonMember(RoutingMode)),
    }),
);

export type CreateDomainNameResponseContent =
  typeof CreateDomainNameResponseContent.Type;

export const CreateRestApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.String,
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    cloneFrom: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    binaryMediaTypes: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    minimumCompressionSize: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    apiKeySource: Schema.optionalKey(optionalRestJsonMember(ApiKeySourceType)),
    endpointConfiguration: Schema.optionalKey(
      optionalRestJsonMember(EndpointConfiguration),
    ),
    policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
    disableExecuteApiEndpoint: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    securityPolicy: Schema.optionalKey(optionalRestJsonMember(SecurityPolicy)),
    endpointAccessMode: Schema.optionalKey(
      optionalRestJsonMember(EndpointAccessMode),
    ),
  }),
);

export type CreateRestApiRequest = typeof CreateRestApiRequest.Type;

export const CreateRestApiResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      createdDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      warnings: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      binaryMediaTypes: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      minimumCompressionSize: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      apiKeySource: Schema.optionalKey(
        optionalRestJsonMember(ApiKeySourceType),
      ),
      endpointConfiguration: Schema.optionalKey(
        optionalRestJsonMember(EndpointConfiguration),
      ),
      policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
      disableExecuteApiEndpoint: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
      ),
      rootResourceId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      securityPolicy: Schema.optionalKey(
        optionalRestJsonMember(SecurityPolicy),
      ),
      endpointAccessMode: Schema.optionalKey(
        optionalRestJsonMember(EndpointAccessMode),
      ),
      apiStatus: Schema.optionalKey(optionalRestJsonMember(ApiStatus)),
      apiStatusMessage: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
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
  Schema.Struct({
    domainName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    domainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    domainNameArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    certificateName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    certificateArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    certificateUploadDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    regionalDomainName: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    regionalHostedZoneId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    regionalCertificateName: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    regionalCertificateArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    distributionDomainName: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    distributionHostedZoneId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    endpointConfiguration: Schema.optionalKey(
      optionalRestJsonMember(EndpointConfiguration),
    ),
    domainNameStatus: Schema.optionalKey(
      optionalRestJsonMember(DomainNameStatus),
    ),
    domainNameStatusMessage: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    securityPolicy: Schema.optionalKey(optionalRestJsonMember(SecurityPolicy)),
    endpointAccessMode: Schema.optionalKey(
      optionalRestJsonMember(EndpointAccessMode),
    ),
    tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
    mutualTlsAuthentication: Schema.optionalKey(
      optionalRestJsonMember(MutualTlsAuthentication),
    ),
    ownershipVerificationCertificateArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    managementPolicy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    routingMode: Schema.optionalKey(optionalRestJsonMember(RoutingMode)),
  }).annotate({ identifier: "DomainName" }),
);

export type DomainName = typeof DomainName.Type;

export const RestApi = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    createdDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    warnings: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    binaryMediaTypes: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    minimumCompressionSize: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    apiKeySource: Schema.optionalKey(optionalRestJsonMember(ApiKeySourceType)),
    endpointConfiguration: Schema.optionalKey(
      optionalRestJsonMember(EndpointConfiguration),
    ),
    policy: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
    disableExecuteApiEndpoint: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    rootResourceId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    securityPolicy: Schema.optionalKey(optionalRestJsonMember(SecurityPolicy)),
    endpointAccessMode: Schema.optionalKey(
      optionalRestJsonMember(EndpointAccessMode),
    ),
    apiStatus: Schema.optionalKey(optionalRestJsonMember(ApiStatus)),
    apiStatusMessage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "RestApi" }),
);

export type RestApi = typeof RestApi.Type;

export const UpdateAccountRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    patchOperations: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(PatchOperation)),
    ),
  }),
);

export type UpdateAccountRequest = typeof UpdateAccountRequest.Type;

export const UpdateApiKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiKey: Schema.String,
    patchOperations: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(PatchOperation)),
    ),
  }),
);

export type UpdateApiKeyRequest = typeof UpdateApiKeyRequest.Type;

export const UpdateAuthorizerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
    authorizerId: Schema.String,
    patchOperations: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(PatchOperation)),
    ),
  }),
);

export type UpdateAuthorizerRequest = typeof UpdateAuthorizerRequest.Type;

export const UpdateBasePathMappingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      domainName: Schema.String,
      domainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      basePath: Schema.String,
      patchOperations: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(PatchOperation)),
      ),
    }),
);

export type UpdateBasePathMappingRequest =
  typeof UpdateBasePathMappingRequest.Type;

export const UpdateClientCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      clientCertificateId: Schema.String,
      patchOperations: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(PatchOperation)),
      ),
    }),
);

export type UpdateClientCertificateRequest =
  typeof UpdateClientCertificateRequest.Type;

export const UpdateDeploymentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
    deploymentId: Schema.String,
    patchOperations: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(PatchOperation)),
    ),
  }),
);

export type UpdateDeploymentRequest = typeof UpdateDeploymentRequest.Type;

export const UpdateDocumentationPartRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      restApiId: Schema.String,
      documentationPartId: Schema.String,
      patchOperations: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(PatchOperation)),
      ),
    }),
);

export type UpdateDocumentationPartRequest =
  typeof UpdateDocumentationPartRequest.Type;

export const UpdateDocumentationVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      restApiId: Schema.String,
      documentationVersion: Schema.String,
      patchOperations: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(PatchOperation)),
      ),
    }),
  );

export type UpdateDocumentationVersionRequest =
  typeof UpdateDocumentationVersionRequest.Type;

export const UpdateDomainNameRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    domainName: Schema.String,
    domainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    patchOperations: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(PatchOperation)),
    ),
  }),
);

export type UpdateDomainNameRequest = typeof UpdateDomainNameRequest.Type;

export const UpdateGatewayResponseRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      restApiId: Schema.String,
      responseType: GatewayResponseType,
      patchOperations: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(PatchOperation)),
      ),
    }),
);

export type UpdateGatewayResponseRequest =
  typeof UpdateGatewayResponseRequest.Type;

export const UpdateIntegrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
    resourceId: Schema.String,
    httpMethod: Schema.String,
    patchOperations: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(PatchOperation)),
    ),
  }),
);

export type UpdateIntegrationRequest = typeof UpdateIntegrationRequest.Type;

export const UpdateIntegrationResponseRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      restApiId: Schema.String,
      resourceId: Schema.String,
      httpMethod: Schema.String,
      statusCode: Schema.String.check(schemaPattern),
      patchOperations: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(PatchOperation)),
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
  Schema.Struct({
    restApiId: Schema.String,
    modelName: Schema.String,
    patchOperations: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(PatchOperation)),
    ),
  }),
);

export type UpdateModelRequest = typeof UpdateModelRequest.Type;

export const UpdateRequestValidatorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      restApiId: Schema.String,
      requestValidatorId: Schema.String,
      patchOperations: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(PatchOperation)),
      ),
    }),
);

export type UpdateRequestValidatorRequest =
  typeof UpdateRequestValidatorRequest.Type;

export const UpdateResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
    resourceId: Schema.String,
    patchOperations: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(PatchOperation)),
    ),
  }),
);

export type UpdateResourceRequest = typeof UpdateResourceRequest.Type;

export const UpdateRestApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
    patchOperations: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(PatchOperation)),
    ),
  }),
);

export type UpdateRestApiRequest = typeof UpdateRestApiRequest.Type;

export const UpdateStageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    restApiId: Schema.String,
    stageName: Schema.String,
    patchOperations: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(PatchOperation)),
    ),
  }),
);

export type UpdateStageRequest = typeof UpdateStageRequest.Type;

export const UpdateUsageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    usagePlanId: Schema.String,
    keyId: Schema.String,
    patchOperations: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(PatchOperation)),
    ),
  }),
);

export type UpdateUsageRequest = typeof UpdateUsageRequest.Type;

export const UpdateUsagePlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    usagePlanId: Schema.String,
    patchOperations: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(PatchOperation)),
    ),
  }),
);

export type UpdateUsagePlanRequest = typeof UpdateUsagePlanRequest.Type;

export const UpdateVpcLinkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    vpcLinkId: Schema.String,
    patchOperations: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(PatchOperation)),
    ),
  }),
);

export type UpdateVpcLinkRequest = typeof UpdateVpcLinkRequest.Type;

export const PathToMapOfMethodSnapshot = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, MapOfMethodSnapshot).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "PathToMapOfMethodSnapshot",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PathToMapOfMethodSnapshot = typeof PathToMapOfMethodSnapshot.Type;

export const MapOfMethodSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, MethodSetting).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "MapOfMethodSettings",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfMethodSettings = typeof MapOfMethodSettings.Type;

export const CreateUsagePlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.String,
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    apiStages: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(ApiStage)),
    ),
    throttle: Schema.optionalKey(optionalRestJsonMember(ThrottleSettings)),
    quota: Schema.optionalKey(optionalRestJsonMember(QuotaSettings)),
    tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  }),
);

export type CreateUsagePlanRequest = typeof CreateUsagePlanRequest.Type;

export const CreateUsagePlanResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      apiStages: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(ApiStage)),
      ),
      throttle: Schema.optionalKey(optionalRestJsonMember(ThrottleSettings)),
      quota: Schema.optionalKey(optionalRestJsonMember(QuotaSettings)),
      productCode: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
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
  Schema.Struct({
    id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    apiStages: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(ApiStage)),
    ),
    throttle: Schema.optionalKey(optionalRestJsonMember(ThrottleSettings)),
    quota: Schema.optionalKey(optionalRestJsonMember(QuotaSettings)),
    productCode: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
  }).annotate({ identifier: "UsagePlan" }),
);

export type UsagePlan = typeof UsagePlan.Type;

export const GetDocumentationPartsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      item: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(DocumentationPart)),
      ),
      position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type GetDocumentationPartsResponseContent =
  typeof GetDocumentationPartsResponseContent.Type;

export const GetIntegrationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      type: Schema.optionalKey(optionalRestJsonMember(IntegrationType)),
      httpMethod: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      uri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      connectionType: Schema.optionalKey(
        optionalRestJsonMember(ConnectionType),
      ),
      connectionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      credentials: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      requestParameters: Schema.optionalKey(
        optionalRestJsonMember(MapOfStringToString),
      ),
      requestTemplates: Schema.optionalKey(
        optionalRestJsonMember(MapOfStringToString),
      ),
      passthroughBehavior: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      contentHandling: Schema.optionalKey(
        optionalRestJsonMember(ContentHandlingStrategy),
      ),
      timeoutInMillis: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      cacheNamespace: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      cacheKeyParameters: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      integrationResponses: Schema.optionalKey(
        optionalRestJsonMember(MapOfIntegrationResponse),
      ),
      tlsConfig: Schema.optionalKey(optionalRestJsonMember(TlsConfig)),
      responseTransferMode: Schema.optionalKey(
        optionalRestJsonMember(ResponseTransferMode),
      ),
      integrationTarget: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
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
  Schema.Struct({
    type: Schema.optionalKey(optionalRestJsonMember(IntegrationType)),
    httpMethod: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    uri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    connectionType: Schema.optionalKey(optionalRestJsonMember(ConnectionType)),
    connectionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    credentials: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    requestParameters: Schema.optionalKey(
      optionalRestJsonMember(MapOfStringToString),
    ),
    requestTemplates: Schema.optionalKey(
      optionalRestJsonMember(MapOfStringToString),
    ),
    passthroughBehavior: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    contentHandling: Schema.optionalKey(
      optionalRestJsonMember(ContentHandlingStrategy),
    ),
    timeoutInMillis: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    cacheNamespace: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    cacheKeyParameters: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    integrationResponses: Schema.optionalKey(
      optionalRestJsonMember(MapOfIntegrationResponse),
    ),
    tlsConfig: Schema.optionalKey(optionalRestJsonMember(TlsConfig)),
    responseTransferMode: Schema.optionalKey(
      optionalRestJsonMember(ResponseTransferMode),
    ),
    integrationTarget: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
  }).annotate({ identifier: "Integration" }),
);

export type Integration = typeof Integration.Type;

export const GetDomainNamesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      item: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(DomainName)),
      ),
      position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type GetDomainNamesResponseContent =
  typeof GetDomainNamesResponseContent.Type;

export const GetRestApisResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    item: Schema.optionalKey(optionalRestJsonMember(Schema.Array(RestApi))),
    position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type GetRestApisResponseContent = typeof GetRestApisResponseContent.Type;

export const CreateDeploymentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      createdDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      apiSummary: Schema.optionalKey(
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
  Schema.Struct({
    id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    createdDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    apiSummary: Schema.optionalKey(
      optionalRestJsonMember(PathToMapOfMethodSnapshot),
    ),
  }).annotate({ identifier: "Deployment" }),
);

export type Deployment = typeof Deployment.Type;

export const CreateStageResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deploymentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    clientCertificateId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    stageName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    cacheClusterEnabled: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    cacheClusterSize: Schema.optionalKey(
      optionalRestJsonMember(CacheClusterSize),
    ),
    cacheClusterStatus: Schema.optionalKey(
      optionalRestJsonMember(CacheClusterStatus),
    ),
    methodSettings: Schema.optionalKey(
      optionalRestJsonMember(MapOfMethodSettings),
    ),
    variables: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
    documentationVersion: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    accessLogSettings: Schema.optionalKey(
      optionalRestJsonMember(AccessLogSettings),
    ),
    canarySettings: Schema.optionalKey(optionalRestJsonMember(CanarySettings)),
    tracingEnabled: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    webAclArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
    createdDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    lastUpdatedDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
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
  Schema.Struct({
    deploymentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    clientCertificateId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    stageName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    cacheClusterEnabled: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    cacheClusterSize: Schema.optionalKey(
      optionalRestJsonMember(CacheClusterSize),
    ),
    cacheClusterStatus: Schema.optionalKey(
      optionalRestJsonMember(CacheClusterStatus),
    ),
    methodSettings: Schema.optionalKey(
      optionalRestJsonMember(MapOfMethodSettings),
    ),
    variables: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
    documentationVersion: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    accessLogSettings: Schema.optionalKey(
      optionalRestJsonMember(AccessLogSettings),
    ),
    canarySettings: Schema.optionalKey(optionalRestJsonMember(CanarySettings)),
    tracingEnabled: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
    ),
    webAclArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    tags: Schema.optionalKey(optionalRestJsonMember(MapOfStringToString)),
    createdDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    lastUpdatedDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }).annotate({ identifier: "Stage" }),
);

export type Stage = typeof Stage.Type;

export const GetUsagePlansResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      item: Schema.optionalKey(optionalRestJsonMember(Schema.Array(UsagePlan))),
      position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type GetUsagePlansResponseContent =
  typeof GetUsagePlansResponseContent.Type;

export const GetMethodResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    httpMethod: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    authorizationType: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    authorizerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    apiKeyRequired: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    requestValidatorId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    operationName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    requestParameters: Schema.optionalKey(
      optionalRestJsonMember(MapOfStringToBoolean),
    ),
    requestModels: Schema.optionalKey(
      optionalRestJsonMember(MapOfStringToString),
    ),
    methodResponses: Schema.optionalKey(
      optionalRestJsonMember(MapOfMethodResponse),
    ),
    methodIntegration: Schema.optionalKey(optionalRestJsonMember(Integration)),
    authorizationScopes: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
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
  Schema.Struct({
    httpMethod: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    authorizationType: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    authorizerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    apiKeyRequired: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    requestValidatorId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    operationName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    requestParameters: Schema.optionalKey(
      optionalRestJsonMember(MapOfStringToBoolean),
    ),
    requestModels: Schema.optionalKey(
      optionalRestJsonMember(MapOfStringToString),
    ),
    methodResponses: Schema.optionalKey(
      optionalRestJsonMember(MapOfMethodResponse),
    ),
    methodIntegration: Schema.optionalKey(optionalRestJsonMember(Integration)),
    authorizationScopes: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
  }).annotate({ identifier: "Method" }),
);

export type Method = typeof Method.Type;

export const GetDeploymentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      item: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Deployment)),
      ),
      position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type GetDeploymentsResponseContent =
  typeof GetDeploymentsResponseContent.Type;

export const GetStagesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    item: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Stage))),
  }),
);

export type GetStagesResponseContent = typeof GetStagesResponseContent.Type;

export const MapOfMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Method).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "MapOfMethod",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MapOfMethod = typeof MapOfMethod.Type;

export const CreateResourceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      parentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      pathPart: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      path: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      resourceMethods: Schema.optionalKey(optionalRestJsonMember(MapOfMethod)),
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
  Schema.Struct({
    id: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    parentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    pathPart: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    path: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    resourceMethods: Schema.optionalKey(optionalRestJsonMember(MapOfMethod)),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const GetResourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      item: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Resource))),
      position: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type GetResourcesResponseContent =
  typeof GetResourcesResponseContent.Type;
