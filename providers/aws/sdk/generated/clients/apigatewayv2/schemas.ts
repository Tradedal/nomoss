// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")),
);

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const ConflictException = BadRequestException;

export type ConflictException = typeof ConflictException.Type;

export const NotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    resourceType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type NotFoundException = typeof NotFoundException.Type;

export const TooManyRequestsException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    limitType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const CreateApiMappingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiId: Schema.String,
    apiMappingKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    DomainName: Schema.String,
    stage: Schema.String,
  }),
);

export type CreateApiMappingRequest = typeof CreateApiMappingRequest.Type;

export const CreateApiMappingResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      apiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      apiMappingId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      apiMappingKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      stage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type CreateApiMappingResponseContent =
  typeof CreateApiMappingResponseContent.Type;

export const CreateDeploymentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApiId: Schema.String,
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    stageName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type CreateDeploymentRequest = typeof CreateDeploymentRequest.Type;

export const AccessDeniedException = BadRequestException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const CreateModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApiId: Schema.String,
    contentType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    name: Schema.String,
    schema: Schema.String,
  }),
);

export type CreateModelRequest = typeof CreateModelRequest.Type;

export const CreateModelResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    contentType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    modelId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    schema: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type CreateModelResponseContent = typeof CreateModelResponseContent.Type;

export const DeleteAccessLogSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ApiId: Schema.String,
      StageName: Schema.String,
    }),
);

export type DeleteAccessLogSettingsRequest =
  typeof DeleteAccessLogSettingsRequest.Type;

export const DeleteApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApiId: Schema.String,
  }),
);

export type DeleteApiRequest = typeof DeleteApiRequest.Type;

export const DeleteApiMappingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApiMappingId: Schema.String,
    DomainName: Schema.String,
  }),
);

export type DeleteApiMappingRequest = typeof DeleteApiMappingRequest.Type;

export const DeleteAuthorizerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApiId: Schema.String,
    AuthorizerId: Schema.String,
  }),
);

export type DeleteAuthorizerRequest = typeof DeleteAuthorizerRequest.Type;

export const DeleteCorsConfigurationRequest = DeleteApiRequest;

export type DeleteCorsConfigurationRequest =
  typeof DeleteCorsConfigurationRequest.Type;

export const DeleteDeploymentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApiId: Schema.String,
    DeploymentId: Schema.String,
  }),
);

export type DeleteDeploymentRequest = typeof DeleteDeploymentRequest.Type;

export const DeleteDomainNameRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DomainName: Schema.String,
  }),
);

export type DeleteDomainNameRequest = typeof DeleteDomainNameRequest.Type;

export const DeleteIntegrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApiId: Schema.String,
    IntegrationId: Schema.String,
  }),
);

export type DeleteIntegrationRequest = typeof DeleteIntegrationRequest.Type;

export const DeleteIntegrationResponseRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApiId: Schema.String,
      IntegrationId: Schema.String,
      IntegrationResponseId: Schema.String,
    }),
  );

export type DeleteIntegrationResponseRequest =
  typeof DeleteIntegrationResponseRequest.Type;

export const DeleteModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApiId: Schema.String,
    ModelId: Schema.String,
  }),
);

export type DeleteModelRequest = typeof DeleteModelRequest.Type;

export const DeletePortalRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PortalId: Schema.String,
  }),
);

export type DeletePortalRequest = typeof DeletePortalRequest.Type;

export const DeletePortalProductRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PortalProductId: Schema.String,
  }),
);

export type DeletePortalProductRequest = typeof DeletePortalProductRequest.Type;

export const DeletePortalProductSharingPolicyRequest =
  DeletePortalProductRequest;

export type DeletePortalProductSharingPolicyRequest =
  typeof DeletePortalProductSharingPolicyRequest.Type;

export const DeleteProductPageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PortalProductId: Schema.String,
    ProductPageId: Schema.String,
  }),
);

export type DeleteProductPageRequest = typeof DeleteProductPageRequest.Type;

export const DeleteProductRestEndpointPageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PortalProductId: Schema.String,
      ProductRestEndpointPageId: Schema.String,
    }),
  );

export type DeleteProductRestEndpointPageRequest =
  typeof DeleteProductRestEndpointPageRequest.Type;

export const DeleteRouteRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApiId: Schema.String,
    RouteId: Schema.String,
  }),
);

export type DeleteRouteRequest = typeof DeleteRouteRequest.Type;

export const DeleteRouteRequestParameterRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApiId: Schema.String,
      RequestParameterKey: Schema.String,
      RouteId: Schema.String,
    }),
  );

export type DeleteRouteRequestParameterRequest =
  typeof DeleteRouteRequestParameterRequest.Type;

export const DeleteRouteResponseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApiId: Schema.String,
    RouteId: Schema.String,
    RouteResponseId: Schema.String,
  }),
);

export type DeleteRouteResponseRequest = typeof DeleteRouteResponseRequest.Type;

export const DeleteRouteSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApiId: Schema.String,
    RouteKey: Schema.String,
    StageName: Schema.String,
  }),
);

export type DeleteRouteSettingsRequest = typeof DeleteRouteSettingsRequest.Type;

export const DeleteRoutingRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DomainName: Schema.String,
    DomainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    RoutingRuleId: Schema.String,
  }),
);

export type DeleteRoutingRuleRequest = typeof DeleteRoutingRuleRequest.Type;

export const DeleteStageRequest = DeleteAccessLogSettingsRequest;

export type DeleteStageRequest = typeof DeleteStageRequest.Type;

export const DeleteVpcLinkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    VpcLinkId: Schema.String,
  }),
);

export type DeleteVpcLinkRequest = typeof DeleteVpcLinkRequest.Type;

export const DisablePortalRequest = DeletePortalRequest;

export type DisablePortalRequest = typeof DisablePortalRequest.Type;

export const ExportApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApiId: Schema.String,
    ExportVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    IncludeExtensions: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    OutputType: Schema.String,
    Specification: Schema.String,
    StageName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type ExportApiRequest = typeof ExportApiRequest.Type;

export const ExportApiResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    body: Schema.optionalKey(
      Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
  }),
);

export type ExportApiResponse = typeof ExportApiResponse.Type;

export const GetApiRequest = DeleteApiRequest;

export type GetApiRequest = typeof GetApiRequest.Type;

export const GetApiMappingRequest = DeleteApiMappingRequest;

export type GetApiMappingRequest = typeof GetApiMappingRequest.Type;

export const GetApiMappingResponseContent = CreateApiMappingResponseContent;

export type GetApiMappingResponseContent =
  typeof GetApiMappingResponseContent.Type;

export const GetApiMappingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DomainName: Schema.String,
    MaxResults: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type GetApiMappingsRequest = typeof GetApiMappingsRequest.Type;

export const GetApisRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MaxResults: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type GetApisRequest = typeof GetApisRequest.Type;

export const GetAuthorizerRequest = DeleteAuthorizerRequest;

export type GetAuthorizerRequest = typeof GetAuthorizerRequest.Type;

export const GetAuthorizersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApiId: Schema.String,
    MaxResults: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type GetAuthorizersRequest = typeof GetAuthorizersRequest.Type;

export const GetDeploymentRequest = DeleteDeploymentRequest;

export type GetDeploymentRequest = typeof GetDeploymentRequest.Type;

export const GetDeploymentsRequest = GetAuthorizersRequest;

export type GetDeploymentsRequest = typeof GetDeploymentsRequest.Type;

export const GetDomainNameRequest = DeleteDomainNameRequest;

export type GetDomainNameRequest = typeof GetDomainNameRequest.Type;

export const GetDomainNamesRequest = GetApisRequest;

export type GetDomainNamesRequest = typeof GetDomainNamesRequest.Type;

export const GetIntegrationRequest = DeleteIntegrationRequest;

export type GetIntegrationRequest = typeof GetIntegrationRequest.Type;

export const GetIntegrationResponseRequest = DeleteIntegrationResponseRequest;

export type GetIntegrationResponseRequest =
  typeof GetIntegrationResponseRequest.Type;

export const GetIntegrationResponsesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ApiId: Schema.String,
      IntegrationId: Schema.String,
      MaxResults: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type GetIntegrationResponsesRequest =
  typeof GetIntegrationResponsesRequest.Type;

export const GetIntegrationsRequest = GetAuthorizersRequest;

export type GetIntegrationsRequest = typeof GetIntegrationsRequest.Type;

export const GetModelRequest = DeleteModelRequest;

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

export const GetPortalRequest = DeletePortalRequest;

export type GetPortalRequest = typeof GetPortalRequest.Type;

export const GetPortalProductRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PortalProductId: Schema.String,
    ResourceOwnerAccountId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
  }),
);

export type GetPortalProductRequest = typeof GetPortalProductRequest.Type;

export const GetPortalProductSharingPolicyRequest = DeletePortalProductRequest;

export type GetPortalProductSharingPolicyRequest =
  typeof GetPortalProductSharingPolicyRequest.Type;

export const GetPortalProductSharingPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      policyDocument: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(307200).annotate({
              expected: "a string with at most 307200 code points",
            }),
          ),
        ),
      ),
      portalProductId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(10).annotate({
              expected: "a string with at least 10 code points",
            }),
            Schema.isMaxCodePoints(30).annotate({
              expected: "a string with at most 30 code points",
            }),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type GetPortalProductSharingPolicyResponseContent =
  typeof GetPortalProductSharingPolicyResponseContent.Type;

export const GetProductPageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PortalProductId: Schema.String,
    ProductPageId: Schema.String,
    ResourceOwnerAccountId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
  }),
);

export type GetProductPageRequest = typeof GetProductPageRequest.Type;

export const GetProductRestEndpointPageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      IncludeRawDisplayContent: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      PortalProductId: Schema.String,
      ProductRestEndpointPageId: Schema.String,
      ResourceOwnerAccountId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }),
  );

export type GetProductRestEndpointPageRequest =
  typeof GetProductRestEndpointPageRequest.Type;

export const GetRouteRequest = DeleteRouteRequest;

export type GetRouteRequest = typeof GetRouteRequest.Type;

export const GetRouteResponseRequest = DeleteRouteResponseRequest;

export type GetRouteResponseRequest = typeof GetRouteResponseRequest.Type;

export const GetRouteResponsesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApiId: Schema.String,
    MaxResults: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    RouteId: Schema.String,
  }),
);

export type GetRouteResponsesRequest = typeof GetRouteResponsesRequest.Type;

export const GetRoutesRequest = GetAuthorizersRequest;

export type GetRoutesRequest = typeof GetRoutesRequest.Type;

export const GetRoutingRuleRequest = DeleteRoutingRuleRequest;

export type GetRoutingRuleRequest = typeof GetRoutingRuleRequest.Type;

export const GetStageRequest = DeleteAccessLogSettingsRequest;

export type GetStageRequest = typeof GetStageRequest.Type;

export const GetStagesRequest = GetAuthorizersRequest;

export type GetStagesRequest = typeof GetStagesRequest.Type;

export const GetTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: Schema.String,
  }),
);

export type GetTagsRequest = typeof GetTagsRequest.Type;

export const GetVpcLinkRequest = DeleteVpcLinkRequest;

export type GetVpcLinkRequest = typeof GetVpcLinkRequest.Type;

export const GetVpcLinksRequest = GetApisRequest;

export type GetVpcLinksRequest = typeof GetVpcLinksRequest.Type;

export const ImportApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Basepath: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    body: Schema.String,
    FailOnWarnings: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  }),
);

export type ImportApiRequest = typeof ImportApiRequest.Type;

export const ListPortalProductsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MaxResults: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    ResourceOwner: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type ListPortalProductsRequest = typeof ListPortalProductsRequest.Type;

export const ListPortalsRequest = GetApisRequest;

export type ListPortalsRequest = typeof ListPortalsRequest.Type;

export const ListProductPagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MaxResults: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    PortalProductId: Schema.String,
    ResourceOwnerAccountId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
  }),
);

export type ListProductPagesRequest = typeof ListProductPagesRequest.Type;

export const ListProductRestEndpointPagesRequest = ListProductPagesRequest;

export type ListProductRestEndpointPagesRequest =
  typeof ListProductRestEndpointPagesRequest.Type;

export const ListRoutingRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DomainName: Schema.String,
    DomainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    MaxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type ListRoutingRulesRequest = typeof ListRoutingRulesRequest.Type;

export const PreviewPortalRequest = DeletePortalRequest;

export type PreviewPortalRequest = typeof PreviewPortalRequest.Type;

export const PublishPortalRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    description: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
    ),
    PortalId: Schema.String,
  }),
);

export type PublishPortalRequest = typeof PublishPortalRequest.Type;

export const PutPortalProductSharingPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      policyDocument: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(307200).annotate({
          expected: "a string with at most 307200 code points",
        }),
      ),
      PortalProductId: Schema.String,
    }),
  );

export type PutPortalProductSharingPolicyRequest =
  typeof PutPortalProductSharingPolicyRequest.Type;

export const ReimportApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApiId: Schema.String,
    Basepath: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    body: Schema.String,
    FailOnWarnings: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  }),
);

export type ReimportApiRequest = typeof ReimportApiRequest.Type;

export const ResetAuthorizersCacheRequest = DeleteAccessLogSettingsRequest;

export type ResetAuthorizersCacheRequest =
  typeof ResetAuthorizersCacheRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: Schema.String,
    TagKeys: Schema.Array(Schema.String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateApiMappingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiId: Schema.String,
    ApiMappingId: Schema.String,
    apiMappingKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    DomainName: Schema.String,
    stage: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type UpdateApiMappingRequest = typeof UpdateApiMappingRequest.Type;

export const UpdateApiMappingResponseContent = CreateApiMappingResponseContent;

export type UpdateApiMappingResponseContent =
  typeof UpdateApiMappingResponseContent.Type;

export const UpdateDeploymentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApiId: Schema.String,
    DeploymentId: Schema.String,
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type UpdateDeploymentRequest = typeof UpdateDeploymentRequest.Type;

export const UpdateModelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApiId: Schema.String,
    contentType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    ModelId: Schema.String,
    name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    schema: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type UpdateModelRequest = typeof UpdateModelRequest.Type;

export const UpdateModelResponseContent = CreateModelResponseContent;

export type UpdateModelResponseContent = typeof UpdateModelResponseContent.Type;

export const UpdateVpcLinkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    VpcLinkId: Schema.String,
  }),
);

export type UpdateVpcLinkRequest = typeof UpdateVpcLinkRequest.Type;

export const Cors = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    allowCredentials: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    allowHeaders: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    allowMethods: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    allowOrigins: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    exposeHeaders: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    maxAge: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          Schema.isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Cors" }),
);

export type Cors = typeof Cors.Type;

export const IpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "IpAddressType" }),
);

export type IpAddressType = typeof IpAddressType.Type;

export const ProtocolType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ProtocolType" }),
);

export type ProtocolType = typeof ProtocolType.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const AuthorizerType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "AuthorizerType" }),
);

export type AuthorizerType = typeof AuthorizerType.Type;

export const JWTConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    audience: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    issuer: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "JWTConfiguration" }),
);

export type JWTConfiguration = typeof JWTConfiguration.Type;

export const DeploymentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "DeploymentStatus" }),
);

export type DeploymentStatus = typeof DeploymentStatus.Type;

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

export const ConnectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ConnectionType" }),
);

export type ConnectionType = typeof ConnectionType.Type;

export const ContentHandlingStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ContentHandlingStrategy" }),
);

export type ContentHandlingStrategy = typeof ContentHandlingStrategy.Type;

export const IntegrationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "IntegrationType" }),
);

export type IntegrationType = typeof IntegrationType.Type;

export const PassthroughBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "PassthroughBehavior" }),
);

export type PassthroughBehavior = typeof PassthroughBehavior.Type;

export const IntegrationParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "IntegrationParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type IntegrationParameters = typeof IntegrationParameters.Type;

export const TemplateMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "TemplateMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TemplateMap = typeof TemplateMap.Type;

export const TlsConfigInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    serverNameToVerify: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
  }).annotate({ identifier: "TlsConfigInput" }),
);

export type TlsConfigInput = typeof TlsConfigInput.Type;

export const TlsConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    serverNameToVerify: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
  }).annotate({ identifier: "TlsConfig" }),
);

export type TlsConfig = typeof TlsConfig.Type;

export const EndpointConfigurationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      certificateArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(10).annotate({
              expected: "a string with at least 10 code points",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
          ),
        ),
      ),
      domainName: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(3).annotate({
              expected: "a string with at least 3 code points",
            }),
            Schema.isMaxCodePoints(256).annotate({
              expected: "a string with at most 256 code points",
            }),
          ),
        ),
      ),
      portalDefaultDomainName: Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
      portalDomainHostedZoneId: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    }).annotate({ identifier: "EndpointConfigurationResponse" }),
);

export type EndpointConfigurationResponse =
  typeof EndpointConfigurationResponse.Type;

export const PublishStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "PublishStatus" }),
);

export type PublishStatus = typeof PublishStatus.Type;

export const StatusException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    exception: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        ),
      ),
    ),
    message: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "StatusException" }),
);

export type StatusException = typeof StatusException.Type;

export const DisplayContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    body: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(32768).annotate({
        expected: "a string with at most 32768 code points",
      }),
    ),
    title: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  }).annotate({ identifier: "DisplayContent" }),
);

export type DisplayContent = typeof DisplayContent.Type;

export const TryItState = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "TryItState" }),
);

export type TryItState = typeof TryItState.Type;

export const EndpointDisplayContentResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      body: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(32768).annotate({
              expected: "a string with at most 32768 code points",
            }),
          ),
        ),
      ),
      endpoint: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
      operationName: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(255).annotate({
              expected: "a string with at most 255 code points",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "EndpointDisplayContentResponse" }),
);

export type EndpointDisplayContentResponse =
  typeof EndpointDisplayContentResponse.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const AuthorizationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "AuthorizationType" }),
);

export type AuthorizationType = typeof AuthorizationType.Type;

export const RouteModels = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "RouteModels",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RouteModels = typeof RouteModels.Type;

export const AccessLogSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    destinationArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    format: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "AccessLogSettings" }),
);

export type AccessLogSettings = typeof AccessLogSettings.Type;

export const StageVariablesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "StageVariablesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StageVariablesMap = typeof StageVariablesMap.Type;

export const VpcLinkStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "VpcLinkStatus" }),
);

export type VpcLinkStatus = typeof VpcLinkStatus.Type;

export const VpcLinkVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "VpcLinkVersion" }),
);

export type VpcLinkVersion = typeof VpcLinkVersion.Type;

export const ApiMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiId: Schema.String,
    apiMappingId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    apiMappingKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    stage: Schema.String,
  }).annotate({ identifier: "ApiMapping" }),
);

export type ApiMapping = typeof ApiMapping.Type;

export const Model = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    contentType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    modelId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    name: Schema.String,
    schema: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "Model" }),
);

export type Model = typeof Model.Type;

export const ProductPageSummaryNoBody = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    lastModified: Schema.String.annotate({ format: "date-time" }),
    pageTitle: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
    productPageArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    productPageId: Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
      schemaPattern,
    ),
  }).annotate({ identifier: "ProductPageSummaryNoBody" }),
);

export type ProductPageSummaryNoBody = typeof ProductPageSummaryNoBody.Type;

export const DomainNameStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "DomainNameStatus" }),
);

export type DomainNameStatus = typeof DomainNameStatus.Type;

export const EndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "EndpointType" }),
);

export type EndpointType = typeof EndpointType.Type;

export const SecurityPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "SecurityPolicy" }),
);

export type SecurityPolicy = typeof SecurityPolicy.Type;

export const CognitoConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    appClientId: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
    userPoolArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    userPoolDomain: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  }).annotate({ identifier: "CognitoConfig" }),
);

export type CognitoConfig = typeof CognitoConfig.Type;

export const None = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "None" }),
);

export type None = typeof None.Type;

export const ACMManaged = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    certificateArn: Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    domainName: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  }).annotate({ identifier: "ACMManaged" }),
);

export type ACMManaged = typeof ACMManaged.Type;

export const Section = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    productRestEndpointPageArns: Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    sectionName: Schema.String,
  }).annotate({ identifier: "Section" }),
);

export type Section = typeof Section.Type;

export const DisplayContentOverrides = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    body: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(32768).annotate({
            expected: "a string with at most 32768 code points",
          }),
        ),
      ),
    ),
    endpoint: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
    ),
    operationName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "DisplayContentOverrides" }),
);

export type DisplayContentOverrides = typeof DisplayContentOverrides.Type;

export const IdentifierParts = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    method: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(20).annotate({
        expected: "a string with at most 20 code points",
      }),
    ),
    path: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(4096).annotate({
        expected: "a string with at most 4096 code points",
      }),
    ),
    restApiId: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(50).annotate({
        expected: "a string with at most 50 code points",
      }),
    ),
    stage: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  }).annotate({ identifier: "IdentifierParts" }),
);

export type IdentifierParts = typeof IdentifierParts.Type;

export const ParameterConstraints = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    required: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  }).annotate({ identifier: "ParameterConstraints" }),
);

export type ParameterConstraints = typeof ParameterConstraints.Type;

export const RoutingRuleActionInvokeApi = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiId: Schema.String,
    stage: Schema.String,
    stripBasePath: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
  }).annotate({ identifier: "RoutingRuleActionInvokeApi" }),
);

export type RoutingRuleActionInvokeApi = typeof RoutingRuleActionInvokeApi.Type;

export const RoutingRuleMatchBasePaths = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    anyOf: Schema.Array(Schema.String),
  }).annotate({ identifier: "RoutingRuleMatchBasePaths" }),
);

export type RoutingRuleMatchBasePaths = typeof RoutingRuleMatchBasePaths.Type;

export const LoggingLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "LoggingLevel" }),
);

export type LoggingLevel = typeof LoggingLevel.Type;

export const PreviewStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "PreviewStatus" }),
);

export type PreviewStatus = typeof PreviewStatus.Type;

export const CustomColors = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    accentColor: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(16).annotate({
        expected: "a string with at most 16 code points",
      }),
    ),
    backgroundColor: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(16).annotate({
        expected: "a string with at most 16 code points",
      }),
    ),
    errorValidationColor: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(16).annotate({
        expected: "a string with at most 16 code points",
      }),
    ),
    headerColor: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(16).annotate({
        expected: "a string with at most 16 code points",
      }),
    ),
    navigationColor: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(16).annotate({
        expected: "a string with at most 16 code points",
      }),
    ),
    textColor: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(16).annotate({
        expected: "a string with at most 16 code points",
      }),
    ),
  }).annotate({ identifier: "CustomColors" }),
);

export type CustomColors = typeof CustomColors.Type;

export const RoutingRuleMatchHeaderValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      header: Schema.String,
      valueGlob: Schema.String,
    }).annotate({ identifier: "RoutingRuleMatchHeaderValue" }),
);

export type RoutingRuleMatchHeaderValue =
  typeof RoutingRuleMatchHeaderValue.Type;

export const UpdateApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApiId: Schema.String,
    apiKeySelectionExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    corsConfiguration: Schema.optionalKey(optionalRestJsonMember(Cors)),
    credentialsArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    disableSchemaValidation: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    disableExecuteApiEndpoint: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    ipAddressType: Schema.optionalKey(optionalRestJsonMember(IpAddressType)),
    name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    routeKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    routeSelectionExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    target: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type UpdateApiRequest = typeof UpdateApiRequest.Type;

export const CreateApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiKeySelectionExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    corsConfiguration: Schema.optionalKey(optionalRestJsonMember(Cors)),
    credentialsArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    disableSchemaValidation: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    disableExecuteApiEndpoint: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    ipAddressType: Schema.optionalKey(optionalRestJsonMember(IpAddressType)),
    name: Schema.String,
    protocolType: ProtocolType,
    routeKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    routeSelectionExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
    target: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type CreateApiRequest = typeof CreateApiRequest.Type;

export const CreateApiResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiEndpoint: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    apiGatewayManaged: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    apiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    apiKeySelectionExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    corsConfiguration: Schema.optionalKey(optionalRestJsonMember(Cors)),
    createdDate: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
    ),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    disableSchemaValidation: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    disableExecuteApiEndpoint: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    importInfo: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    ipAddressType: Schema.optionalKey(optionalRestJsonMember(IpAddressType)),
    name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    protocolType: Schema.optionalKey(optionalRestJsonMember(ProtocolType)),
    routeSelectionExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
    version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    warnings: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
  }),
);

export type CreateApiResponseContent = typeof CreateApiResponseContent.Type;

export const CreatePortalProductRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    description: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
    ),
    displayName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
    tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreatePortalProductRequest = typeof CreatePortalProductRequest.Type;

export const CreateVpcLinkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.String,
    securityGroupIds: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    subnetIds: Schema.Array(Schema.String),
    tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateVpcLinkRequest = typeof CreateVpcLinkRequest.Type;

export const GetApiResponseContent = CreateApiResponseContent;

export type GetApiResponseContent = typeof GetApiResponseContent.Type;

export const GetTagsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type GetTagsResponseContent = typeof GetTagsResponseContent.Type;

export const ImportApiResponseContent = CreateApiResponseContent;

export type ImportApiResponseContent = typeof ImportApiResponseContent.Type;

export const ReimportApiResponseContent = CreateApiResponseContent;

export type ReimportApiResponseContent = typeof ReimportApiResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: Schema.String,
    tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const UpdateApiResponseContent = CreateApiResponseContent;

export type UpdateApiResponseContent = typeof UpdateApiResponseContent.Type;

export const Api = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiEndpoint: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    apiGatewayManaged: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    apiId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    apiKeySelectionExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    corsConfiguration: Schema.optionalKey(optionalRestJsonMember(Cors)),
    createdDate: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
    ),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    disableSchemaValidation: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    disableExecuteApiEndpoint: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    importInfo: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    ipAddressType: Schema.optionalKey(optionalRestJsonMember(IpAddressType)),
    name: Schema.String,
    protocolType: ProtocolType,
    routeSelectionExpression: Schema.String,
    tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
    version: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    warnings: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
  }).annotate({ identifier: "Api" }),
);

export type Api = typeof Api.Type;

export const PortalProductSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    description: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
    displayName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
    lastModified: Schema.String.annotate({ format: "date-time" }),
    portalProductArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    portalProductId: Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
      schemaPattern,
    ),
    tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "PortalProductSummary" }),
);

export type PortalProductSummary = typeof PortalProductSummary.Type;

export const CreateAuthorizerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApiId: Schema.String,
    authorizerCredentialsArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    authorizerPayloadFormatVersion: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    authorizerResultTtlInSeconds: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(3600).annotate({
            expected: "a value less than or equal to 3600",
          }),
        ),
      ),
    ),
    authorizerType: AuthorizerType,
    authorizerUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    enableSimpleResponses: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    identitySource: Schema.Array(Schema.String),
    identityValidationExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    jwtConfiguration: Schema.optionalKey(
      optionalRestJsonMember(JWTConfiguration),
    ),
    name: Schema.String,
  }),
);

export type CreateAuthorizerRequest = typeof CreateAuthorizerRequest.Type;

export const CreateAuthorizerResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      authorizerCredentialsArn: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      authorizerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      authorizerPayloadFormatVersion: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      authorizerResultTtlInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(3600).annotate({
              expected: "a value less than or equal to 3600",
            }),
          ),
        ),
      ),
      authorizerType: Schema.optionalKey(
        optionalRestJsonMember(AuthorizerType),
      ),
      authorizerUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      enableSimpleResponses: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean),
      ),
      identitySource: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      identityValidationExpression: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      jwtConfiguration: Schema.optionalKey(
        optionalRestJsonMember(JWTConfiguration),
      ),
      name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type CreateAuthorizerResponseContent =
  typeof CreateAuthorizerResponseContent.Type;

export const GetAuthorizerResponseContent = CreateAuthorizerResponseContent;

export type GetAuthorizerResponseContent =
  typeof GetAuthorizerResponseContent.Type;

export const UpdateAuthorizerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApiId: Schema.String,
    authorizerCredentialsArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    AuthorizerId: Schema.String,
    authorizerPayloadFormatVersion: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    authorizerResultTtlInSeconds: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(3600).annotate({
            expected: "a value less than or equal to 3600",
          }),
        ),
      ),
    ),
    authorizerType: Schema.optionalKey(optionalRestJsonMember(AuthorizerType)),
    authorizerUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    enableSimpleResponses: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    identitySource: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    identityValidationExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    jwtConfiguration: Schema.optionalKey(
      optionalRestJsonMember(JWTConfiguration),
    ),
    name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type UpdateAuthorizerRequest = typeof UpdateAuthorizerRequest.Type;

export const UpdateAuthorizerResponseContent = CreateAuthorizerResponseContent;

export type UpdateAuthorizerResponseContent =
  typeof UpdateAuthorizerResponseContent.Type;

export const Authorizer = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    authorizerCredentialsArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    authorizerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    authorizerPayloadFormatVersion: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    authorizerResultTtlInSeconds: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(3600).annotate({
            expected: "a value less than or equal to 3600",
          }),
        ),
      ),
    ),
    authorizerType: Schema.optionalKey(optionalRestJsonMember(AuthorizerType)),
    authorizerUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    enableSimpleResponses: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    identitySource: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    identityValidationExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    jwtConfiguration: Schema.optionalKey(
      optionalRestJsonMember(JWTConfiguration),
    ),
    name: Schema.String,
  }).annotate({ identifier: "Authorizer" }),
);

export type Authorizer = typeof Authorizer.Type;

export const CreateDeploymentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      autoDeployed: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
      createdDate: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
      ),
      deploymentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      deploymentStatus: Schema.optionalKey(
        optionalRestJsonMember(DeploymentStatus),
      ),
      deploymentStatusMessage: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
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
    autoDeployed: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    createdDate: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
    ),
    deploymentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    deploymentStatus: Schema.optionalKey(
      optionalRestJsonMember(DeploymentStatus),
    ),
    deploymentStatusMessage: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "Deployment" }),
);

export type Deployment = typeof Deployment.Type;

export const ResponseParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, IntegrationParameters).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "ResponseParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ResponseParameters = typeof ResponseParameters.Type;

export const CreateIntegrationResponseRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApiId: Schema.String,
      contentHandlingStrategy: Schema.optionalKey(
        optionalRestJsonMember(ContentHandlingStrategy),
      ),
      IntegrationId: Schema.String,
      integrationResponseKey: Schema.String,
      responseParameters: Schema.optionalKey(
        optionalRestJsonMember(IntegrationParameters),
      ),
      responseTemplates: Schema.optionalKey(
        optionalRestJsonMember(TemplateMap),
      ),
      templateSelectionExpression: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }),
  );

export type CreateIntegrationResponseRequest =
  typeof CreateIntegrationResponseRequest.Type;

export const CreateIntegrationResponseResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      contentHandlingStrategy: Schema.optionalKey(
        optionalRestJsonMember(ContentHandlingStrategy),
      ),
      integrationResponseId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      integrationResponseKey: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      responseParameters: Schema.optionalKey(
        optionalRestJsonMember(IntegrationParameters),
      ),
      responseTemplates: Schema.optionalKey(
        optionalRestJsonMember(TemplateMap),
      ),
      templateSelectionExpression: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }),
  );

export type CreateIntegrationResponseResponseContent =
  typeof CreateIntegrationResponseResponseContent.Type;

export const GetIntegrationResponseResponseContent =
  CreateIntegrationResponseResponseContent;

export type GetIntegrationResponseResponseContent =
  typeof GetIntegrationResponseResponseContent.Type;

export const UpdateIntegrationResponseRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApiId: Schema.String,
      contentHandlingStrategy: Schema.optionalKey(
        optionalRestJsonMember(ContentHandlingStrategy),
      ),
      IntegrationId: Schema.String,
      IntegrationResponseId: Schema.String,
      integrationResponseKey: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      responseParameters: Schema.optionalKey(
        optionalRestJsonMember(IntegrationParameters),
      ),
      responseTemplates: Schema.optionalKey(
        optionalRestJsonMember(TemplateMap),
      ),
      templateSelectionExpression: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }),
  );

export type UpdateIntegrationResponseRequest =
  typeof UpdateIntegrationResponseRequest.Type;

export const UpdateIntegrationResponseResponseContent =
  CreateIntegrationResponseResponseContent;

export type UpdateIntegrationResponseResponseContent =
  typeof UpdateIntegrationResponseResponseContent.Type;

export const IntegrationResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    contentHandlingStrategy: Schema.optionalKey(
      optionalRestJsonMember(ContentHandlingStrategy),
    ),
    integrationResponseId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    integrationResponseKey: Schema.String,
    responseParameters: Schema.optionalKey(
      optionalRestJsonMember(IntegrationParameters),
    ),
    responseTemplates: Schema.optionalKey(optionalRestJsonMember(TemplateMap)),
    templateSelectionExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
  }).annotate({ identifier: "IntegrationResponse" }),
);

export type IntegrationResponse = typeof IntegrationResponse.Type;

export const CreateProductPageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    displayContent: DisplayContent,
    PortalProductId: Schema.String,
  }),
);

export type CreateProductPageRequest = typeof CreateProductPageRequest.Type;

export const CreateProductPageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      displayContent: Schema.optionalKey(
        optionalRestJsonMember(DisplayContent),
      ),
      lastModified: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
      ),
      productPageArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(20).annotate({
              expected: "a string with at least 20 code points",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
          ),
        ),
      ),
      productPageId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(10).annotate({
              expected: "a string with at least 10 code points",
            }),
            Schema.isMaxCodePoints(30).annotate({
              expected: "a string with at most 30 code points",
            }),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type CreateProductPageResponseContent =
  typeof CreateProductPageResponseContent.Type;

export const GetProductPageResponseContent = CreateProductPageResponseContent;

export type GetProductPageResponseContent =
  typeof GetProductPageResponseContent.Type;

export const UpdateProductPageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    displayContent: Schema.optionalKey(optionalRestJsonMember(DisplayContent)),
    PortalProductId: Schema.String,
    ProductPageId: Schema.String,
  }),
);

export type UpdateProductPageRequest = typeof UpdateProductPageRequest.Type;

export const UpdateProductPageResponseContent =
  CreateProductPageResponseContent;

export type UpdateProductPageResponseContent =
  typeof UpdateProductPageResponseContent.Type;

export const CreateVpcLinkResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      createdDate: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
      ),
      name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      securityGroupIds: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      subnetIds: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Schema.String)),
      ),
      tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
      vpcLinkId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      vpcLinkStatus: Schema.optionalKey(optionalRestJsonMember(VpcLinkStatus)),
      vpcLinkStatusMessage: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      vpcLinkVersion: Schema.optionalKey(
        optionalRestJsonMember(VpcLinkVersion),
      ),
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
    createdDate: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
    ),
    name: Schema.String,
    securityGroupIds: Schema.Array(Schema.String),
    subnetIds: Schema.Array(Schema.String),
    tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
    vpcLinkId: Schema.String,
    vpcLinkStatus: Schema.optionalKey(optionalRestJsonMember(VpcLinkStatus)),
    vpcLinkStatusMessage: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    vpcLinkVersion: Schema.optionalKey(optionalRestJsonMember(VpcLinkVersion)),
  }).annotate({ identifier: "VpcLink" }),
);

export type VpcLink = typeof VpcLink.Type;

export const GetApiMappingsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      items: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(ApiMapping)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type GetApiMappingsResponseContent =
  typeof GetApiMappingsResponseContent.Type;

export const GetModelsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    items: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Model))),
    nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type GetModelsResponseContent = typeof GetModelsResponseContent.Type;

export const ListProductPagesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      items: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(ProductPageSummaryNoBody)),
      ),
      nextToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
          ),
        ),
      ),
    }),
);

export type ListProductPagesResponseContent =
  typeof ListProductPagesResponseContent.Type;

export const DomainNameConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiGatewayDomainName: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    certificateArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    certificateName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    certificateUploadDate: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
    ),
    domainNameStatus: Schema.optionalKey(
      optionalRestJsonMember(DomainNameStatus),
    ),
    domainNameStatusMessage: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    endpointType: Schema.optionalKey(optionalRestJsonMember(EndpointType)),
    hostedZoneId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    ipAddressType: Schema.optionalKey(optionalRestJsonMember(IpAddressType)),
    securityPolicy: Schema.optionalKey(optionalRestJsonMember(SecurityPolicy)),
    ownershipVerificationCertificateArn: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
  }).annotate({ identifier: "DomainNameConfiguration" }),
);

export type DomainNameConfiguration = typeof DomainNameConfiguration.Type;

export const Authorization = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    cognitoConfig: Schema.optionalKey(optionalRestJsonMember(CognitoConfig)),
    none: Schema.optionalKey(optionalRestJsonMember(None)),
  }).annotate({ identifier: "Authorization" }),
);

export type Authorization = typeof Authorization.Type;

export const EndpointConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      acmManaged: Schema.optionalKey(optionalRestJsonMember(ACMManaged)),
      none: Schema.optionalKey(optionalRestJsonMember(None)),
    }).annotate({ identifier: "EndpointConfigurationRequest" }),
);

export type EndpointConfigurationRequest =
  typeof EndpointConfigurationRequest.Type;

export const DisplayOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    contents: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Section))),
    overviewPageArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(20).annotate({
            expected: "a string with at least 20 code points",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      ),
    ),
    productPageArns: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(
          Schema.String.check(
            Schema.isMinCodePoints(20).annotate({
              expected: "a string with at least 20 code points",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "DisplayOrder" }),
);

export type DisplayOrder = typeof DisplayOrder.Type;

export const EndpointDisplayContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    none: Schema.optionalKey(optionalRestJsonMember(None)),
    overrides: Schema.optionalKey(
      optionalRestJsonMember(DisplayContentOverrides),
    ),
  }).annotate({ identifier: "EndpointDisplayContent" }),
);

export type EndpointDisplayContent = typeof EndpointDisplayContent.Type;

export const RestEndpointIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    identifierParts: Schema.optionalKey(
      optionalRestJsonMember(IdentifierParts),
    ),
  }).annotate({ identifier: "RestEndpointIdentifier" }),
);

export type RestEndpointIdentifier = typeof RestEndpointIdentifier.Type;

export const RouteParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, ParameterConstraints).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "RouteParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RouteParameters = typeof RouteParameters.Type;

export const RoutingRuleAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    invokeApi: RoutingRuleActionInvokeApi,
  }).annotate({ identifier: "RoutingRuleAction" }),
);

export type RoutingRuleAction = typeof RoutingRuleAction.Type;

export const RouteSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    dataTraceEnabled: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    detailedMetricsEnabled: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    loggingLevel: Schema.optionalKey(optionalRestJsonMember(LoggingLevel)),
    throttlingBurstLimit: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    throttlingRateLimit: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }).annotate({ identifier: "RouteSettings" }),
);

export type RouteSettings = typeof RouteSettings.Type;

export const Preview = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    previewStatus: PreviewStatus,
    previewUrl: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    statusException: Schema.optionalKey(
      optionalRestJsonMember(StatusException),
    ),
  }).annotate({ identifier: "Preview" }),
);

export type Preview = typeof Preview.Type;

export const PortalTheme = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    customColors: CustomColors,
    logoLastUploaded: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "PortalTheme" }),
);

export type PortalTheme = typeof PortalTheme.Type;

export const RoutingRuleMatchHeaders = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    anyOf: Schema.Array(RoutingRuleMatchHeaderValue),
  }).annotate({ identifier: "RoutingRuleMatchHeaders" }),
);

export type RoutingRuleMatchHeaders = typeof RoutingRuleMatchHeaders.Type;

export const GetApisResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    items: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Api))),
    nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type GetApisResponseContent = typeof GetApisResponseContent.Type;

export const ListPortalProductsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      items: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(PortalProductSummary)),
      ),
      nextToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
          ),
        ),
      ),
    }),
  );

export type ListPortalProductsResponseContent =
  typeof ListPortalProductsResponseContent.Type;

export const GetAuthorizersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      items: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Authorizer)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type GetAuthorizersResponseContent =
  typeof GetAuthorizersResponseContent.Type;

export const GetDeploymentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      items: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Deployment)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type GetDeploymentsResponseContent =
  typeof GetDeploymentsResponseContent.Type;

export const CreateIntegrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApiId: Schema.String,
    connectionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    connectionType: Schema.optionalKey(optionalRestJsonMember(ConnectionType)),
    contentHandlingStrategy: Schema.optionalKey(
      optionalRestJsonMember(ContentHandlingStrategy),
    ),
    credentialsArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    integrationMethod: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    integrationSubtype: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    integrationType: IntegrationType,
    integrationUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    passthroughBehavior: Schema.optionalKey(
      optionalRestJsonMember(PassthroughBehavior),
    ),
    payloadFormatVersion: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    requestParameters: Schema.optionalKey(
      optionalRestJsonMember(IntegrationParameters),
    ),
    requestTemplates: Schema.optionalKey(optionalRestJsonMember(TemplateMap)),
    responseParameters: Schema.optionalKey(
      optionalRestJsonMember(ResponseParameters),
    ),
    templateSelectionExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    timeoutInMillis: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(50).annotate({
            expected: "a value greater than or equal to 50",
          }),
          Schema.isLessThanOrEqualTo(30000).annotate({
            expected: "a value less than or equal to 30000",
          }),
        ),
      ),
    ),
    tlsConfig: Schema.optionalKey(optionalRestJsonMember(TlsConfigInput)),
  }),
);

export type CreateIntegrationRequest = typeof CreateIntegrationRequest.Type;

export const CreateIntegrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      apiGatewayManaged: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean),
      ),
      connectionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      connectionType: Schema.optionalKey(
        optionalRestJsonMember(ConnectionType),
      ),
      contentHandlingStrategy: Schema.optionalKey(
        optionalRestJsonMember(ContentHandlingStrategy),
      ),
      credentialsArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      integrationId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      integrationMethod: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      integrationResponseSelectionExpression: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      integrationSubtype: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      integrationType: Schema.optionalKey(
        optionalRestJsonMember(IntegrationType),
      ),
      integrationUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      passthroughBehavior: Schema.optionalKey(
        optionalRestJsonMember(PassthroughBehavior),
      ),
      payloadFormatVersion: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      requestParameters: Schema.optionalKey(
        optionalRestJsonMember(IntegrationParameters),
      ),
      requestTemplates: Schema.optionalKey(optionalRestJsonMember(TemplateMap)),
      responseParameters: Schema.optionalKey(
        optionalRestJsonMember(ResponseParameters),
      ),
      templateSelectionExpression: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      timeoutInMillis: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(50).annotate({
              expected: "a value greater than or equal to 50",
            }),
            Schema.isLessThanOrEqualTo(30000).annotate({
              expected: "a value less than or equal to 30000",
            }),
          ),
        ),
      ),
      tlsConfig: Schema.optionalKey(optionalRestJsonMember(TlsConfig)),
    }),
  );

export type CreateIntegrationResponseContent =
  typeof CreateIntegrationResponseContent.Type;

export const GetIntegrationResponseContent = CreateIntegrationResponseContent;

export type GetIntegrationResponseContent =
  typeof GetIntegrationResponseContent.Type;

export const UpdateIntegrationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApiId: Schema.String,
    connectionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    connectionType: Schema.optionalKey(optionalRestJsonMember(ConnectionType)),
    contentHandlingStrategy: Schema.optionalKey(
      optionalRestJsonMember(ContentHandlingStrategy),
    ),
    credentialsArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    IntegrationId: Schema.String,
    integrationMethod: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    integrationSubtype: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    integrationType: Schema.optionalKey(
      optionalRestJsonMember(IntegrationType),
    ),
    integrationUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    passthroughBehavior: Schema.optionalKey(
      optionalRestJsonMember(PassthroughBehavior),
    ),
    payloadFormatVersion: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    requestParameters: Schema.optionalKey(
      optionalRestJsonMember(IntegrationParameters),
    ),
    requestTemplates: Schema.optionalKey(optionalRestJsonMember(TemplateMap)),
    responseParameters: Schema.optionalKey(
      optionalRestJsonMember(ResponseParameters),
    ),
    templateSelectionExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    timeoutInMillis: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(50).annotate({
            expected: "a value greater than or equal to 50",
          }),
          Schema.isLessThanOrEqualTo(30000).annotate({
            expected: "a value less than or equal to 30000",
          }),
        ),
      ),
    ),
    tlsConfig: Schema.optionalKey(optionalRestJsonMember(TlsConfigInput)),
  }),
);

export type UpdateIntegrationRequest = typeof UpdateIntegrationRequest.Type;

export const UpdateIntegrationResponseContent =
  CreateIntegrationResponseContent;

export type UpdateIntegrationResponseContent =
  typeof UpdateIntegrationResponseContent.Type;

export const Integration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiGatewayManaged: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    connectionId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    connectionType: Schema.optionalKey(optionalRestJsonMember(ConnectionType)),
    contentHandlingStrategy: Schema.optionalKey(
      optionalRestJsonMember(ContentHandlingStrategy),
    ),
    credentialsArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    integrationId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    integrationMethod: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    integrationResponseSelectionExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    integrationSubtype: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    integrationType: Schema.optionalKey(
      optionalRestJsonMember(IntegrationType),
    ),
    integrationUri: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    passthroughBehavior: Schema.optionalKey(
      optionalRestJsonMember(PassthroughBehavior),
    ),
    payloadFormatVersion: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    requestParameters: Schema.optionalKey(
      optionalRestJsonMember(IntegrationParameters),
    ),
    requestTemplates: Schema.optionalKey(optionalRestJsonMember(TemplateMap)),
    responseParameters: Schema.optionalKey(
      optionalRestJsonMember(ResponseParameters),
    ),
    templateSelectionExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    timeoutInMillis: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(50).annotate({
            expected: "a value greater than or equal to 50",
          }),
          Schema.isLessThanOrEqualTo(30000).annotate({
            expected: "a value less than or equal to 30000",
          }),
        ),
      ),
    ),
    tlsConfig: Schema.optionalKey(optionalRestJsonMember(TlsConfig)),
  }).annotate({ identifier: "Integration" }),
);

export type Integration = typeof Integration.Type;

export const GetIntegrationResponsesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      items: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(IntegrationResponse)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type GetIntegrationResponsesResponseContent =
  typeof GetIntegrationResponsesResponseContent.Type;

export const GetVpcLinksResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    items: Schema.optionalKey(optionalRestJsonMember(Schema.Array(VpcLink))),
    nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type GetVpcLinksResponseContent = typeof GetVpcLinksResponseContent.Type;

export const CreateDomainNameRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    domainName: Schema.String,
    domainNameConfigurations: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(DomainNameConfiguration)),
    ),
    mutualTlsAuthentication: Schema.optionalKey(
      optionalRestJsonMember(MutualTlsAuthenticationInput),
    ),
    routingMode: Schema.optionalKey(optionalRestJsonMember(RoutingMode)),
    tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateDomainNameRequest = typeof CreateDomainNameRequest.Type;

export const CreateDomainNameResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      apiMappingSelectionExpression: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      domainName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      domainNameArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      domainNameConfigurations: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(DomainNameConfiguration)),
      ),
      mutualTlsAuthentication: Schema.optionalKey(
        optionalRestJsonMember(MutualTlsAuthentication),
      ),
      routingMode: Schema.optionalKey(optionalRestJsonMember(RoutingMode)),
      tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type CreateDomainNameResponseContent =
  typeof CreateDomainNameResponseContent.Type;

export const GetDomainNameResponseContent = CreateDomainNameResponseContent;

export type GetDomainNameResponseContent =
  typeof GetDomainNameResponseContent.Type;

export const UpdateDomainNameRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DomainName: Schema.String,
    domainNameConfigurations: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(DomainNameConfiguration)),
    ),
    mutualTlsAuthentication: Schema.optionalKey(
      optionalRestJsonMember(MutualTlsAuthenticationInput),
    ),
    routingMode: Schema.optionalKey(optionalRestJsonMember(RoutingMode)),
  }),
);

export type UpdateDomainNameRequest = typeof UpdateDomainNameRequest.Type;

export const UpdateDomainNameResponseContent = CreateDomainNameResponseContent;

export type UpdateDomainNameResponseContent =
  typeof UpdateDomainNameResponseContent.Type;

export const DomainName = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiMappingSelectionExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    domainName: Schema.String,
    domainNameArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    domainNameConfigurations: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(DomainNameConfiguration)),
    ),
    mutualTlsAuthentication: Schema.optionalKey(
      optionalRestJsonMember(MutualTlsAuthentication),
    ),
    routingMode: Schema.optionalKey(optionalRestJsonMember(RoutingMode)),
    tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "DomainName" }),
);

export type DomainName = typeof DomainName.Type;

export const CreatePortalProductResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      description: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(1024).annotate({
              expected: "a string with at most 1024 code points",
            }),
          ),
        ),
      ),
      displayName: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(255).annotate({
              expected: "a string with at most 255 code points",
            }),
          ),
        ),
      ),
      displayOrder: Schema.optionalKey(optionalRestJsonMember(DisplayOrder)),
      lastModified: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
      ),
      portalProductArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(20).annotate({
              expected: "a string with at least 20 code points",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
          ),
        ),
      ),
      portalProductId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(10).annotate({
              expected: "a string with at least 10 code points",
            }),
            Schema.isMaxCodePoints(30).annotate({
              expected: "a string with at most 30 code points",
            }),
            schemaPattern,
          ),
        ),
      ),
      tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreatePortalProductResponseContent =
  typeof CreatePortalProductResponseContent.Type;

export const GetPortalProductResponseContent =
  CreatePortalProductResponseContent;

export type GetPortalProductResponseContent =
  typeof GetPortalProductResponseContent.Type;

export const UpdatePortalProductRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    description: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
    ),
    displayName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        ),
      ),
    ),
    displayOrder: Schema.optionalKey(optionalRestJsonMember(DisplayOrder)),
    PortalProductId: Schema.String,
  }),
);

export type UpdatePortalProductRequest = typeof UpdatePortalProductRequest.Type;

export const UpdatePortalProductResponseContent =
  CreatePortalProductResponseContent;

export type UpdatePortalProductResponseContent =
  typeof UpdatePortalProductResponseContent.Type;

export const UpdateProductRestEndpointPageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      displayContent: Schema.optionalKey(
        optionalRestJsonMember(EndpointDisplayContent),
      ),
      PortalProductId: Schema.String,
      ProductRestEndpointPageId: Schema.String,
      tryItState: Schema.optionalKey(optionalRestJsonMember(TryItState)),
    }),
  );

export type UpdateProductRestEndpointPageRequest =
  typeof UpdateProductRestEndpointPageRequest.Type;

export const CreateProductRestEndpointPageRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      displayContent: Schema.optionalKey(
        optionalRestJsonMember(EndpointDisplayContent),
      ),
      PortalProductId: Schema.String,
      restEndpointIdentifier: RestEndpointIdentifier,
      tryItState: Schema.optionalKey(optionalRestJsonMember(TryItState)),
    }),
  );

export type CreateProductRestEndpointPageRequest =
  typeof CreateProductRestEndpointPageRequest.Type;

export const CreateProductRestEndpointPageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      displayContent: Schema.optionalKey(
        optionalRestJsonMember(EndpointDisplayContentResponse),
      ),
      lastModified: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
      ),
      productRestEndpointPageArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(20).annotate({
              expected: "a string with at least 20 code points",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
          ),
        ),
      ),
      productRestEndpointPageId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(10).annotate({
              expected: "a string with at least 10 code points",
            }),
            Schema.isMaxCodePoints(30).annotate({
              expected: "a string with at most 30 code points",
            }),
            schemaPattern,
          ),
        ),
      ),
      restEndpointIdentifier: Schema.optionalKey(
        optionalRestJsonMember(RestEndpointIdentifier),
      ),
      status: Schema.optionalKey(optionalRestJsonMember(Status)),
      statusException: Schema.optionalKey(
        optionalRestJsonMember(StatusException),
      ),
      tryItState: Schema.optionalKey(optionalRestJsonMember(TryItState)),
    }),
  );

export type CreateProductRestEndpointPageResponseContent =
  typeof CreateProductRestEndpointPageResponseContent.Type;

export const GetProductRestEndpointPageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      displayContent: Schema.optionalKey(
        optionalRestJsonMember(EndpointDisplayContentResponse),
      ),
      lastModified: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
      ),
      productRestEndpointPageArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(20).annotate({
              expected: "a string with at least 20 code points",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
          ),
        ),
      ),
      productRestEndpointPageId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(10).annotate({
              expected: "a string with at least 10 code points",
            }),
            Schema.isMaxCodePoints(30).annotate({
              expected: "a string with at most 30 code points",
            }),
            schemaPattern,
          ),
        ),
      ),
      rawDisplayContent: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      restEndpointIdentifier: Schema.optionalKey(
        optionalRestJsonMember(RestEndpointIdentifier),
      ),
      status: Schema.optionalKey(optionalRestJsonMember(Status)),
      statusException: Schema.optionalKey(
        optionalRestJsonMember(StatusException),
      ),
      tryItState: Schema.optionalKey(optionalRestJsonMember(TryItState)),
    }),
  );

export type GetProductRestEndpointPageResponseContent =
  typeof GetProductRestEndpointPageResponseContent.Type;

export const UpdateProductRestEndpointPageResponseContent =
  CreateProductRestEndpointPageResponseContent;

export type UpdateProductRestEndpointPageResponseContent =
  typeof UpdateProductRestEndpointPageResponseContent.Type;

export const ProductRestEndpointPageSummaryNoBody =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      endpoint: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
      lastModified: Schema.String.annotate({ format: "date-time" }),
      operationName: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(255).annotate({
              expected: "a string with at most 255 code points",
            }),
          ),
        ),
      ),
      productRestEndpointPageArn: Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
      productRestEndpointPageId: Schema.String.check(
        Schema.isMinCodePoints(10).annotate({
          expected: "a string with at least 10 code points",
        }),
        Schema.isMaxCodePoints(30).annotate({
          expected: "a string with at most 30 code points",
        }),
        schemaPattern,
      ),
      restEndpointIdentifier: RestEndpointIdentifier,
      status: Status,
      statusException: Schema.optionalKey(
        optionalRestJsonMember(StatusException),
      ),
      tryItState: TryItState,
    }).annotate({ identifier: "ProductRestEndpointPageSummaryNoBody" }),
  );

export type ProductRestEndpointPageSummaryNoBody =
  typeof ProductRestEndpointPageSummaryNoBody.Type;

export const CreateRouteRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApiId: Schema.String,
    apiKeyRequired: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    authorizationScopes: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    authorizationType: Schema.optionalKey(
      optionalRestJsonMember(AuthorizationType),
    ),
    authorizerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    modelSelectionExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    operationName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    requestModels: Schema.optionalKey(optionalRestJsonMember(RouteModels)),
    requestParameters: Schema.optionalKey(
      optionalRestJsonMember(RouteParameters),
    ),
    routeKey: Schema.String,
    routeResponseSelectionExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    target: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type CreateRouteRequest = typeof CreateRouteRequest.Type;

export const CreateRouteResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiGatewayManaged: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    apiKeyRequired: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    authorizationScopes: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    authorizationType: Schema.optionalKey(
      optionalRestJsonMember(AuthorizationType),
    ),
    authorizerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    modelSelectionExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    operationName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    requestModels: Schema.optionalKey(optionalRestJsonMember(RouteModels)),
    requestParameters: Schema.optionalKey(
      optionalRestJsonMember(RouteParameters),
    ),
    routeId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    routeKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    routeResponseSelectionExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    target: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type CreateRouteResponseContent = typeof CreateRouteResponseContent.Type;

export const CreateRouteResponseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApiId: Schema.String,
    modelSelectionExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    responseModels: Schema.optionalKey(optionalRestJsonMember(RouteModels)),
    responseParameters: Schema.optionalKey(
      optionalRestJsonMember(RouteParameters),
    ),
    RouteId: Schema.String,
    routeResponseKey: Schema.String,
  }),
);

export type CreateRouteResponseRequest = typeof CreateRouteResponseRequest.Type;

export const CreateRouteResponseResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      modelSelectionExpression: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      responseModels: Schema.optionalKey(optionalRestJsonMember(RouteModels)),
      responseParameters: Schema.optionalKey(
        optionalRestJsonMember(RouteParameters),
      ),
      routeResponseId: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      routeResponseKey: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
    }),
  );

export type CreateRouteResponseResponseContent =
  typeof CreateRouteResponseResponseContent.Type;

export const GetRouteResponseContent = CreateRouteResponseContent;

export type GetRouteResponseContent = typeof GetRouteResponseContent.Type;

export const GetRouteResponseResponseContent =
  CreateRouteResponseResponseContent;

export type GetRouteResponseResponseContent =
  typeof GetRouteResponseResponseContent.Type;

export const UpdateRouteRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApiId: Schema.String,
    apiKeyRequired: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    authorizationScopes: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    authorizationType: Schema.optionalKey(
      optionalRestJsonMember(AuthorizationType),
    ),
    authorizerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    modelSelectionExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    operationName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    requestModels: Schema.optionalKey(optionalRestJsonMember(RouteModels)),
    requestParameters: Schema.optionalKey(
      optionalRestJsonMember(RouteParameters),
    ),
    RouteId: Schema.String,
    routeKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    routeResponseSelectionExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    target: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type UpdateRouteRequest = typeof UpdateRouteRequest.Type;

export const UpdateRouteResponseContent = CreateRouteResponseContent;

export type UpdateRouteResponseContent = typeof UpdateRouteResponseContent.Type;

export const UpdateRouteResponseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApiId: Schema.String,
    modelSelectionExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    responseModels: Schema.optionalKey(optionalRestJsonMember(RouteModels)),
    responseParameters: Schema.optionalKey(
      optionalRestJsonMember(RouteParameters),
    ),
    RouteId: Schema.String,
    RouteResponseId: Schema.String,
    routeResponseKey: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type UpdateRouteResponseRequest = typeof UpdateRouteResponseRequest.Type;

export const UpdateRouteResponseResponseContent =
  CreateRouteResponseResponseContent;

export type UpdateRouteResponseResponseContent =
  typeof UpdateRouteResponseResponseContent.Type;

export const RouteResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    modelSelectionExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    responseModels: Schema.optionalKey(optionalRestJsonMember(RouteModels)),
    responseParameters: Schema.optionalKey(
      optionalRestJsonMember(RouteParameters),
    ),
    routeResponseId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    routeResponseKey: Schema.String,
  }).annotate({ identifier: "RouteResponse" }),
);

export type RouteResponse = typeof RouteResponse.Type;

export const Route = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    apiGatewayManaged: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    apiKeyRequired: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    authorizationScopes: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    authorizationType: Schema.optionalKey(
      optionalRestJsonMember(AuthorizationType),
    ),
    authorizerId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    modelSelectionExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    operationName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    requestModels: Schema.optionalKey(optionalRestJsonMember(RouteModels)),
    requestParameters: Schema.optionalKey(
      optionalRestJsonMember(RouteParameters),
    ),
    routeId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    routeKey: Schema.String,
    routeResponseSelectionExpression: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    target: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "Route" }),
);

export type Route = typeof Route.Type;

export const RouteSettingsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, RouteSettings).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "RouteSettingsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RouteSettingsMap = typeof RouteSettingsMap.Type;

export const PortalContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    description: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
    ),
    displayName: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
    theme: PortalTheme,
  }).annotate({ identifier: "PortalContent" }),
);

export type PortalContent = typeof PortalContent.Type;

export const RoutingRuleCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    matchBasePaths: Schema.optionalKey(
      optionalRestJsonMember(RoutingRuleMatchBasePaths),
    ),
    matchHeaders: Schema.optionalKey(
      optionalRestJsonMember(RoutingRuleMatchHeaders),
    ),
  }).annotate({ identifier: "RoutingRuleCondition" }),
);

export type RoutingRuleCondition = typeof RoutingRuleCondition.Type;

export const GetIntegrationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      items: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(Integration)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type GetIntegrationsResponseContent =
  typeof GetIntegrationsResponseContent.Type;

export const GetDomainNamesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      items: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(DomainName)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
);

export type GetDomainNamesResponseContent =
  typeof GetDomainNamesResponseContent.Type;

export const ListProductRestEndpointPagesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      items: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(ProductRestEndpointPageSummaryNoBody),
        ),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type ListProductRestEndpointPagesResponseContent =
  typeof ListProductRestEndpointPagesResponseContent.Type;

export const GetRouteResponsesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      items: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(RouteResponse)),
      ),
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type GetRouteResponsesResponseContent =
  typeof GetRouteResponsesResponseContent.Type;

export const GetRoutesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    items: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Route))),
    nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type GetRoutesResponseContent = typeof GetRoutesResponseContent.Type;

export const CreateStageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    accessLogSettings: Schema.optionalKey(
      optionalRestJsonMember(AccessLogSettings),
    ),
    ApiId: Schema.String,
    autoDeploy: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    clientCertificateId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    defaultRouteSettings: Schema.optionalKey(
      optionalRestJsonMember(RouteSettings),
    ),
    deploymentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    routeSettings: Schema.optionalKey(optionalRestJsonMember(RouteSettingsMap)),
    stageName: Schema.String,
    stageVariables: Schema.optionalKey(
      optionalRestJsonMember(StageVariablesMap),
    ),
    tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateStageRequest = typeof CreateStageRequest.Type;

export const CreateStageResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    accessLogSettings: Schema.optionalKey(
      optionalRestJsonMember(AccessLogSettings),
    ),
    apiGatewayManaged: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    autoDeploy: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    clientCertificateId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    createdDate: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
    ),
    defaultRouteSettings: Schema.optionalKey(
      optionalRestJsonMember(RouteSettings),
    ),
    deploymentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    lastDeploymentStatusMessage: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    lastUpdatedDate: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
    ),
    routeSettings: Schema.optionalKey(optionalRestJsonMember(RouteSettingsMap)),
    stageName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    stageVariables: Schema.optionalKey(
      optionalRestJsonMember(StageVariablesMap),
    ),
    tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateStageResponseContent = typeof CreateStageResponseContent.Type;

export const GetStageResponseContent = CreateStageResponseContent;

export type GetStageResponseContent = typeof GetStageResponseContent.Type;

export const UpdateStageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    accessLogSettings: Schema.optionalKey(
      optionalRestJsonMember(AccessLogSettings),
    ),
    ApiId: Schema.String,
    autoDeploy: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    clientCertificateId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    defaultRouteSettings: Schema.optionalKey(
      optionalRestJsonMember(RouteSettings),
    ),
    deploymentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    routeSettings: Schema.optionalKey(optionalRestJsonMember(RouteSettingsMap)),
    StageName: Schema.String,
    stageVariables: Schema.optionalKey(
      optionalRestJsonMember(StageVariablesMap),
    ),
  }),
);

export type UpdateStageRequest = typeof UpdateStageRequest.Type;

export const UpdateStageResponseContent = CreateStageResponseContent;

export type UpdateStageResponseContent = typeof UpdateStageResponseContent.Type;

export const Stage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    accessLogSettings: Schema.optionalKey(
      optionalRestJsonMember(AccessLogSettings),
    ),
    apiGatewayManaged: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    autoDeploy: Schema.optionalKey(optionalRestJsonMember(Schema.Boolean)),
    clientCertificateId: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    createdDate: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
    ),
    defaultRouteSettings: Schema.optionalKey(
      optionalRestJsonMember(RouteSettings),
    ),
    deploymentId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    description: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    lastDeploymentStatusMessage: Schema.optionalKey(
      optionalRestJsonMember(Schema.String),
    ),
    lastUpdatedDate: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
    ),
    routeSettings: Schema.optionalKey(optionalRestJsonMember(RouteSettingsMap)),
    stageName: Schema.String,
    stageVariables: Schema.optionalKey(
      optionalRestJsonMember(StageVariablesMap),
    ),
    tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "Stage" }),
);

export type Stage = typeof Stage.Type;

export const CreatePortalRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    authorization: Authorization,
    endpointConfiguration: EndpointConfigurationRequest,
    includedPortalProductArns: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(
          Schema.String.check(
            Schema.isMinCodePoints(20).annotate({
              expected: "a string with at least 20 code points",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
          ),
        ),
      ),
    ),
    logoUri: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1092).annotate({
            expected: "a string with at most 1092 code points",
          }),
        ),
      ),
    ),
    portalContent: PortalContent,
    rumAppMonitorName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        ),
      ),
    ),
    tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreatePortalRequest = typeof CreatePortalRequest.Type;

export const CreatePortalResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      authorization: Schema.optionalKey(optionalRestJsonMember(Authorization)),
      endpointConfiguration: Schema.optionalKey(
        optionalRestJsonMember(EndpointConfigurationResponse),
      ),
      includedPortalProductArns: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(
            Schema.String.check(
              Schema.isMinCodePoints(20).annotate({
                expected: "a string with at least 20 code points",
              }),
              Schema.isMaxCodePoints(2048).annotate({
                expected: "a string with at most 2048 code points",
              }),
            ),
          ),
        ),
      ),
      lastModified: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
      ),
      lastPublished: Schema.optionalKey(
        optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
      ),
      lastPublishedDescription: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(1024).annotate({
              expected: "a string with at most 1024 code points",
            }),
          ),
        ),
      ),
      portalArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(20).annotate({
              expected: "a string with at least 20 code points",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
          ),
        ),
      ),
      portalContent: Schema.optionalKey(optionalRestJsonMember(PortalContent)),
      portalId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(10).annotate({
              expected: "a string with at least 10 code points",
            }),
            Schema.isMaxCodePoints(30).annotate({
              expected: "a string with at most 30 code points",
            }),
            schemaPattern,
          ),
        ),
      ),
      publishStatus: Schema.optionalKey(optionalRestJsonMember(PublishStatus)),
      rumAppMonitorName: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(255).annotate({
              expected: "a string with at most 255 code points",
            }),
          ),
        ),
      ),
      statusException: Schema.optionalKey(
        optionalRestJsonMember(StatusException),
      ),
      tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type CreatePortalResponseContent =
  typeof CreatePortalResponseContent.Type;

export const GetPortalResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    authorization: Schema.optionalKey(optionalRestJsonMember(Authorization)),
    endpointConfiguration: Schema.optionalKey(
      optionalRestJsonMember(EndpointConfigurationResponse),
    ),
    includedPortalProductArns: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(
          Schema.String.check(
            Schema.isMinCodePoints(20).annotate({
              expected: "a string with at least 20 code points",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
          ),
        ),
      ),
    ),
    lastModified: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
    ),
    lastPublished: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
    ),
    lastPublishedDescription: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
    ),
    portalArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(20).annotate({
            expected: "a string with at least 20 code points",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      ),
    ),
    portalContent: Schema.optionalKey(optionalRestJsonMember(PortalContent)),
    portalId: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(10).annotate({
            expected: "a string with at least 10 code points",
          }),
          Schema.isMaxCodePoints(30).annotate({
            expected: "a string with at most 30 code points",
          }),
          schemaPattern,
        ),
      ),
    ),
    preview: Schema.optionalKey(optionalRestJsonMember(Preview)),
    publishStatus: Schema.optionalKey(optionalRestJsonMember(PublishStatus)),
    rumAppMonitorName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        ),
      ),
    ),
    statusException: Schema.optionalKey(
      optionalRestJsonMember(StatusException),
    ),
    tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type GetPortalResponseContent = typeof GetPortalResponseContent.Type;

export const UpdatePortalRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    authorization: Schema.optionalKey(optionalRestJsonMember(Authorization)),
    endpointConfiguration: Schema.optionalKey(
      optionalRestJsonMember(EndpointConfigurationRequest),
    ),
    includedPortalProductArns: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(
          Schema.String.check(
            Schema.isMinCodePoints(20).annotate({
              expected: "a string with at least 20 code points",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
          ),
        ),
      ),
    ),
    logoUri: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1092).annotate({
            expected: "a string with at most 1092 code points",
          }),
        ),
      ),
    ),
    portalContent: Schema.optionalKey(optionalRestJsonMember(PortalContent)),
    PortalId: Schema.String,
    rumAppMonitorName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        ),
      ),
    ),
  }),
);

export type UpdatePortalRequest = typeof UpdatePortalRequest.Type;

export const UpdatePortalResponseContent = GetPortalResponseContent;

export type UpdatePortalResponseContent =
  typeof UpdatePortalResponseContent.Type;

export const PortalSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    authorization: Authorization,
    endpointConfiguration: EndpointConfigurationResponse,
    includedPortalProductArns: Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(20).annotate({
          expected: "a string with at least 20 code points",
        }),
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    lastModified: Schema.String.annotate({ format: "date-time" }),
    lastPublished: Schema.optionalKey(
      optionalRestJsonMember(Schema.String.annotate({ format: "date-time" })),
    ),
    lastPublishedDescription: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
    ),
    portalArn: Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    portalContent: PortalContent,
    portalId: Schema.String.check(
      Schema.isMinCodePoints(10).annotate({
        expected: "a string with at least 10 code points",
      }),
      Schema.isMaxCodePoints(30).annotate({
        expected: "a string with at most 30 code points",
      }),
      schemaPattern,
    ),
    preview: Schema.optionalKey(optionalRestJsonMember(Preview)),
    publishStatus: Schema.optionalKey(optionalRestJsonMember(PublishStatus)),
    rumAppMonitorName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        ),
      ),
    ),
    statusException: Schema.optionalKey(
      optionalRestJsonMember(StatusException),
    ),
    tags: Schema.optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "PortalSummary" }),
);

export type PortalSummary = typeof PortalSummary.Type;

export const CreateRoutingRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    actions: Schema.Array(RoutingRuleAction),
    conditions: Schema.Array(RoutingRuleCondition),
    DomainName: Schema.String,
    DomainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    priority: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema.isLessThanOrEqualTo(1000000).annotate({
        expected: "a value less than or equal to 1000000",
      }),
    ),
  }),
);

export type CreateRoutingRuleRequest = typeof CreateRoutingRuleRequest.Type;

export const CreateRoutingRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      actions: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(RoutingRuleAction)),
      ),
      conditions: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(RoutingRuleCondition)),
      ),
      priority: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(1000000).annotate({
              expected: "a value less than or equal to 1000000",
            }),
          ),
        ),
      ),
      routingRuleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      routingRuleId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }),
  );

export type CreateRoutingRuleResponseContent =
  typeof CreateRoutingRuleResponseContent.Type;

export const GetRoutingRuleResponseContent = CreateRoutingRuleResponseContent;

export type GetRoutingRuleResponseContent =
  typeof GetRoutingRuleResponseContent.Type;

export const PutRoutingRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    actions: Schema.Array(RoutingRuleAction),
    conditions: Schema.Array(RoutingRuleCondition),
    DomainName: Schema.String,
    DomainNameId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    priority: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema.isLessThanOrEqualTo(1000000).annotate({
        expected: "a value less than or equal to 1000000",
      }),
    ),
    RoutingRuleId: Schema.String,
  }),
);

export type PutRoutingRuleRequest = typeof PutRoutingRuleRequest.Type;

export const PutRoutingRuleResponseContent = CreateRoutingRuleResponseContent;

export type PutRoutingRuleResponseContent =
  typeof PutRoutingRuleResponseContent.Type;

export const RoutingRule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    actions: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(RoutingRuleAction)),
    ),
    conditions: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(RoutingRuleCondition)),
    ),
    priority: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000000).annotate({
            expected: "a value less than or equal to 1000000",
          }),
        ),
      ),
    ),
    routingRuleArn: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    routingRuleId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "RoutingRule" }),
);

export type RoutingRule = typeof RoutingRule.Type;

export const GetStagesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    items: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Stage))),
    nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type GetStagesResponseContent = typeof GetStagesResponseContent.Type;

export const ListPortalsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    items: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(PortalSummary)),
    ),
    nextToken: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      ),
    ),
  }),
);

export type ListPortalsResponseContent = typeof ListPortalsResponseContent.Type;

export const ListRoutingRulesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      nextToken: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      routingRules: Schema.optionalKey(
        optionalRestJsonMember(Schema.Array(RoutingRule)),
      ),
    }),
);

export type ListRoutingRulesResponseContent =
  typeof ListRoutingRulesResponseContent.Type;
