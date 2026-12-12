import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AcceptInboundCrossClusterSearchConnectionRequest as Schemas_AcceptInboundCrossClusterSearchConnectionRequest,
  AcceptInboundCrossClusterSearchConnectionResponseContent as Schemas_AcceptInboundCrossClusterSearchConnectionResponseContent,
  AccessDeniedException as Schemas_AccessDeniedException,
  AddTagsRequest as Schemas_AddTagsRequest,
  AssociatePackageRequest as Schemas_AssociatePackageRequest,
  AssociatePackageResponseContent as Schemas_AssociatePackageResponseContent,
  AuthorizeVpcEndpointAccessRequest as Schemas_AuthorizeVpcEndpointAccessRequest,
  AuthorizeVpcEndpointAccessResponseContent as Schemas_AuthorizeVpcEndpointAccessResponseContent,
  BaseException as Schemas_BaseException,
  CancelDomainConfigChangeRequest as Schemas_CancelDomainConfigChangeRequest,
  CancelDomainConfigChangeResponseContent as Schemas_CancelDomainConfigChangeResponseContent,
  CancelElasticsearchServiceSoftwareUpdateRequest as Schemas_CancelElasticsearchServiceSoftwareUpdateRequest,
  CancelElasticsearchServiceSoftwareUpdateResponseContent as Schemas_CancelElasticsearchServiceSoftwareUpdateResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateElasticsearchDomainRequest as Schemas_CreateElasticsearchDomainRequest,
  CreateElasticsearchDomainResponseContent as Schemas_CreateElasticsearchDomainResponseContent,
  CreateOutboundCrossClusterSearchConnectionRequest as Schemas_CreateOutboundCrossClusterSearchConnectionRequest,
  CreateOutboundCrossClusterSearchConnectionResponseContent as Schemas_CreateOutboundCrossClusterSearchConnectionResponseContent,
  CreatePackageRequest as Schemas_CreatePackageRequest,
  CreatePackageResponseContent as Schemas_CreatePackageResponseContent,
  CreateVpcEndpointRequest as Schemas_CreateVpcEndpointRequest,
  CreateVpcEndpointResponseContent as Schemas_CreateVpcEndpointResponseContent,
  DeleteElasticsearchDomainRequest as Schemas_DeleteElasticsearchDomainRequest,
  DeleteElasticsearchDomainResponseContent as Schemas_DeleteElasticsearchDomainResponseContent,
  DeleteInboundCrossClusterSearchConnectionRequest as Schemas_DeleteInboundCrossClusterSearchConnectionRequest,
  DeleteInboundCrossClusterSearchConnectionResponseContent as Schemas_DeleteInboundCrossClusterSearchConnectionResponseContent,
  DeleteOutboundCrossClusterSearchConnectionRequest as Schemas_DeleteOutboundCrossClusterSearchConnectionRequest,
  DeleteOutboundCrossClusterSearchConnectionResponseContent as Schemas_DeleteOutboundCrossClusterSearchConnectionResponseContent,
  DeletePackageRequest as Schemas_DeletePackageRequest,
  DeletePackageResponseContent as Schemas_DeletePackageResponseContent,
  DeleteVpcEndpointRequest as Schemas_DeleteVpcEndpointRequest,
  DeleteVpcEndpointResponseContent as Schemas_DeleteVpcEndpointResponseContent,
  DescribeDomainAutoTunesRequest as Schemas_DescribeDomainAutoTunesRequest,
  DescribeDomainAutoTunesResponseContent as Schemas_DescribeDomainAutoTunesResponseContent,
  DescribeDomainChangeProgressRequest as Schemas_DescribeDomainChangeProgressRequest,
  DescribeDomainChangeProgressResponseContent as Schemas_DescribeDomainChangeProgressResponseContent,
  DescribeElasticsearchDomainConfigRequest as Schemas_DescribeElasticsearchDomainConfigRequest,
  DescribeElasticsearchDomainConfigResponseContent as Schemas_DescribeElasticsearchDomainConfigResponseContent,
  DescribeElasticsearchDomainRequest as Schemas_DescribeElasticsearchDomainRequest,
  DescribeElasticsearchDomainResponseContent as Schemas_DescribeElasticsearchDomainResponseContent,
  DescribeElasticsearchDomainsRequest as Schemas_DescribeElasticsearchDomainsRequest,
  DescribeElasticsearchDomainsResponseContent as Schemas_DescribeElasticsearchDomainsResponseContent,
  DescribeElasticsearchInstanceTypeLimitsRequest as Schemas_DescribeElasticsearchInstanceTypeLimitsRequest,
  DescribeElasticsearchInstanceTypeLimitsResponseContent as Schemas_DescribeElasticsearchInstanceTypeLimitsResponseContent,
  DescribeInboundCrossClusterSearchConnectionsRequest as Schemas_DescribeInboundCrossClusterSearchConnectionsRequest,
  DescribeInboundCrossClusterSearchConnectionsResponseContent as Schemas_DescribeInboundCrossClusterSearchConnectionsResponseContent,
  DescribeOutboundCrossClusterSearchConnectionsRequest as Schemas_DescribeOutboundCrossClusterSearchConnectionsRequest,
  DescribeOutboundCrossClusterSearchConnectionsResponseContent as Schemas_DescribeOutboundCrossClusterSearchConnectionsResponseContent,
  DescribePackagesRequest as Schemas_DescribePackagesRequest,
  DescribePackagesResponseContent as Schemas_DescribePackagesResponseContent,
  DescribeReservedElasticsearchInstanceOfferingsRequest as Schemas_DescribeReservedElasticsearchInstanceOfferingsRequest,
  DescribeReservedElasticsearchInstanceOfferingsResponseContent as Schemas_DescribeReservedElasticsearchInstanceOfferingsResponseContent,
  DescribeReservedElasticsearchInstancesRequest as Schemas_DescribeReservedElasticsearchInstancesRequest,
  DescribeReservedElasticsearchInstancesResponseContent as Schemas_DescribeReservedElasticsearchInstancesResponseContent,
  DescribeVpcEndpointsRequest as Schemas_DescribeVpcEndpointsRequest,
  DescribeVpcEndpointsResponseContent as Schemas_DescribeVpcEndpointsResponseContent,
  DisabledOperationException as Schemas_DisabledOperationException,
  DissociatePackageRequest as Schemas_DissociatePackageRequest,
  DissociatePackageResponseContent as Schemas_DissociatePackageResponseContent,
  GetCompatibleElasticsearchVersionsRequest as Schemas_GetCompatibleElasticsearchVersionsRequest,
  GetCompatibleElasticsearchVersionsResponseContent as Schemas_GetCompatibleElasticsearchVersionsResponseContent,
  GetPackageVersionHistoryRequest as Schemas_GetPackageVersionHistoryRequest,
  GetPackageVersionHistoryResponseContent as Schemas_GetPackageVersionHistoryResponseContent,
  GetUpgradeHistoryRequest as Schemas_GetUpgradeHistoryRequest,
  GetUpgradeHistoryResponseContent as Schemas_GetUpgradeHistoryResponseContent,
  GetUpgradeStatusRequest as Schemas_GetUpgradeStatusRequest,
  GetUpgradeStatusResponseContent as Schemas_GetUpgradeStatusResponseContent,
  InternalException as Schemas_InternalException,
  InvalidPaginationTokenException as Schemas_InvalidPaginationTokenException,
  InvalidTypeException as Schemas_InvalidTypeException,
  LimitExceededException as Schemas_LimitExceededException,
  ListDomainNamesRequest as Schemas_ListDomainNamesRequest,
  ListDomainNamesResponseContent as Schemas_ListDomainNamesResponseContent,
  ListDomainsForPackageRequest as Schemas_ListDomainsForPackageRequest,
  ListDomainsForPackageResponseContent as Schemas_ListDomainsForPackageResponseContent,
  ListElasticsearchInstanceTypesRequest as Schemas_ListElasticsearchInstanceTypesRequest,
  ListElasticsearchInstanceTypesResponseContent as Schemas_ListElasticsearchInstanceTypesResponseContent,
  ListElasticsearchVersionsRequest as Schemas_ListElasticsearchVersionsRequest,
  ListElasticsearchVersionsResponseContent as Schemas_ListElasticsearchVersionsResponseContent,
  ListPackagesForDomainRequest as Schemas_ListPackagesForDomainRequest,
  ListPackagesForDomainResponseContent as Schemas_ListPackagesForDomainResponseContent,
  ListTagsRequest as Schemas_ListTagsRequest,
  ListTagsResponseContent as Schemas_ListTagsResponseContent,
  ListVpcEndpointAccessRequest as Schemas_ListVpcEndpointAccessRequest,
  ListVpcEndpointAccessResponseContent as Schemas_ListVpcEndpointAccessResponseContent,
  ListVpcEndpointsForDomainRequest as Schemas_ListVpcEndpointsForDomainRequest,
  ListVpcEndpointsForDomainResponseContent as Schemas_ListVpcEndpointsForDomainResponseContent,
  ListVpcEndpointsRequest as Schemas_ListVpcEndpointsRequest,
  ListVpcEndpointsResponseContent as Schemas_ListVpcEndpointsResponseContent,
  PurchaseReservedElasticsearchInstanceOfferingRequest as Schemas_PurchaseReservedElasticsearchInstanceOfferingRequest,
  PurchaseReservedElasticsearchInstanceOfferingResponseContent as Schemas_PurchaseReservedElasticsearchInstanceOfferingResponseContent,
  RejectInboundCrossClusterSearchConnectionRequest as Schemas_RejectInboundCrossClusterSearchConnectionRequest,
  RejectInboundCrossClusterSearchConnectionResponseContent as Schemas_RejectInboundCrossClusterSearchConnectionResponseContent,
  RemoveTagsRequest as Schemas_RemoveTagsRequest,
  ResourceAlreadyExistsException as Schemas_ResourceAlreadyExistsException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RevokeVpcEndpointAccessRequest as Schemas_RevokeVpcEndpointAccessRequest,
  StartElasticsearchServiceSoftwareUpdateRequest as Schemas_StartElasticsearchServiceSoftwareUpdateRequest,
  StartElasticsearchServiceSoftwareUpdateResponseContent as Schemas_StartElasticsearchServiceSoftwareUpdateResponseContent,
  Unit as Schemas_Unit,
  UpdateElasticsearchDomainConfigRequest as Schemas_UpdateElasticsearchDomainConfigRequest,
  UpdateElasticsearchDomainConfigResponseContent as Schemas_UpdateElasticsearchDomainConfigResponseContent,
  UpdatePackageRequest as Schemas_UpdatePackageRequest,
  UpdatePackageResponseContent as Schemas_UpdatePackageResponseContent,
  UpdateVpcEndpointRequest as Schemas_UpdateVpcEndpointRequest,
  UpdateVpcEndpointResponseContent as Schemas_UpdateVpcEndpointResponseContent,
  UpgradeElasticsearchDomainRequest as Schemas_UpgradeElasticsearchDomainRequest,
  UpgradeElasticsearchDomainResponseContent as Schemas_UpgradeElasticsearchDomainResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const elasticsearchServiceService: AwsServiceDefinition = {
  service: "com.amazonaws.elasticsearchservice#AmazonElasticsearchService2015",
  version: "2015-01-01",
  protocol: "restJson1",
  signingName: "es",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://es.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://es.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://es.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://es.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://es.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://es.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://es-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://es-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://es-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://es-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://es-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://es-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://aos.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://aos.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://es.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://es.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://es.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://es.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://es-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://es-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://es-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://es-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://es-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://es-fips.{region}.api.amazonwebservices.eu",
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

const elasticsearchServiceErrorDisabledOperationException = {
  name: "DisabledOperationException",
  retryable: null,
  schema: Schemas_DisabledOperationException,
};

const elasticsearchServiceErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const elasticsearchServiceErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const elasticsearchServiceErrorBaseException = {
  name: "BaseException",
  retryable: null,
  schema: Schemas_BaseException,
};

const elasticsearchServiceErrorInternalException = {
  name: "InternalException",
  retryable: null,
  schema: Schemas_InternalException,
};

const elasticsearchServiceErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const elasticsearchServiceErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const elasticsearchServiceErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const elasticsearchServiceErrorInvalidTypeException = {
  name: "InvalidTypeException",
  retryable: null,
  schema: Schemas_InvalidTypeException,
};

const elasticsearchServiceErrorResourceAlreadyExistsException = {
  name: "ResourceAlreadyExistsException",
  retryable: null,
  schema: Schemas_ResourceAlreadyExistsException,
};

const elasticsearchServiceErrorInvalidPaginationTokenException = {
  name: "InvalidPaginationTokenException",
  retryable: null,
  schema: Schemas_InvalidPaginationTokenException,
};

const acceptInboundCrossClusterSearchConnectionOperation = () =>
  ({
    name: "AcceptInboundCrossClusterSearchConnection",
    method: "PUT",
    path: "/2015-01-01/es/ccs/inboundConnection/:CrossClusterSearchConnectionId/accept",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_AcceptInboundCrossClusterSearchConnectionRequest.mapFields(
          FxStruct_pick(["CrossClusterSearchConnectionId"]),
        ),
    },
    input: Schemas_AcceptInboundCrossClusterSearchConnectionRequest,
    output: Schemas_AcceptInboundCrossClusterSearchConnectionResponseContent,
    errors: [
      elasticsearchServiceErrorDisabledOperationException,
      elasticsearchServiceErrorLimitExceededException,
      elasticsearchServiceErrorResourceNotFoundException,
    ],
  }) as const;

const addTagsOperation = () =>
  ({
    name: "AddTags",
    method: "POST",
    path: "/2015-01-01/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_AddTagsRequest.mapFields(
        FxStruct_pick(["TagList", "ARN"]),
      ),
    },
    input: Schemas_AddTagsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorLimitExceededException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const associatePackageOperation = () =>
  ({
    name: "AssociatePackage",
    method: "POST",
    path: "/2015-01-01/packages/associate/:PackageID/:DomainName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociatePackageRequest.mapFields(
        FxStruct_pick(["DomainName", "PackageID"]),
      ),
    },
    input: Schemas_AssociatePackageRequest,
    output: Schemas_AssociatePackageResponseContent,
    errors: [
      elasticsearchServiceErrorAccessDeniedException,
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorConflictException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const authorizeVpcEndpointAccessOperation = () =>
  ({
    name: "AuthorizeVpcEndpointAccess",
    method: "POST",
    path: "/2015-01-01/es/domain/:DomainName/authorizeVpcEndpointAccess",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AuthorizeVpcEndpointAccessRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_AuthorizeVpcEndpointAccessRequest.mapFields(
        FxStruct_pick(["Account"]),
      ),
    },
    input: Schemas_AuthorizeVpcEndpointAccessRequest,
    output: Schemas_AuthorizeVpcEndpointAccessResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorDisabledOperationException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorLimitExceededException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const cancelDomainConfigChangeOperation = () =>
  ({
    name: "CancelDomainConfigChange",
    method: "POST",
    path: "/2015-01-01/es/domain/:DomainName/config/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelDomainConfigChangeRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_CancelDomainConfigChangeRequest.mapFields(
        FxStruct_pick(["DryRun"]),
      ),
    },
    input: Schemas_CancelDomainConfigChangeRequest,
    output: Schemas_CancelDomainConfigChangeResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorDisabledOperationException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const cancelElasticsearchServiceSoftwareUpdateOperation = () =>
  ({
    name: "CancelElasticsearchServiceSoftwareUpdate",
    method: "POST",
    path: "/2015-01-01/es/serviceSoftwareUpdate/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      payload:
        Schemas_CancelElasticsearchServiceSoftwareUpdateRequest.mapFields(
          FxStruct_pick(["DomainName"]),
        ),
    },
    input: Schemas_CancelElasticsearchServiceSoftwareUpdateRequest,
    output: Schemas_CancelElasticsearchServiceSoftwareUpdateResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const createElasticsearchDomainOperation = () =>
  ({
    name: "CreateElasticsearchDomain",
    method: "POST",
    path: "/2015-01-01/es/domain",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateElasticsearchDomainRequest.mapFields(
        FxStruct_pick([
          "ElasticsearchClusterConfig",
          "DomainName",
          "ElasticsearchVersion",
          "AutoTuneOptions",
          "EngineMode",
          "LogPublishingOptions",
          "SnapshotOptions",
          "VPCOptions",
          "AutomatedSnapshotPauseOptions",
          "UseCase",
          "NodeToNodeEncryptionOptions",
          "DeploymentStrategyOptions",
          "AccessPolicies",
          "DomainEndpointOptions",
          "CognitoOptions",
          "AdvancedOptions",
          "AdvancedSecurityOptions",
          "EBSOptions",
          "TagList",
          "EncryptionAtRestOptions",
        ]),
      ),
    },
    input: Schemas_CreateElasticsearchDomainRequest,
    output: Schemas_CreateElasticsearchDomainResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorDisabledOperationException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorInvalidTypeException,
      elasticsearchServiceErrorLimitExceededException,
      elasticsearchServiceErrorResourceAlreadyExistsException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const createOutboundCrossClusterSearchConnectionOperation = () =>
  ({
    name: "CreateOutboundCrossClusterSearchConnection",
    method: "POST",
    path: "/2015-01-01/es/ccs/outboundConnection",
    rest: {
      status: 200,
    },
    requestFields: {
      payload:
        Schemas_CreateOutboundCrossClusterSearchConnectionRequest.mapFields(
          FxStruct_pick([
            "ConnectionAlias",
            "SourceDomainInfo",
            "DestinationDomainInfo",
          ]),
        ),
    },
    input: Schemas_CreateOutboundCrossClusterSearchConnectionRequest,
    output: Schemas_CreateOutboundCrossClusterSearchConnectionResponseContent,
    errors: [
      elasticsearchServiceErrorDisabledOperationException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorLimitExceededException,
      elasticsearchServiceErrorResourceAlreadyExistsException,
    ],
  }) as const;

const createPackageOperation = () =>
  ({
    name: "CreatePackage",
    method: "POST",
    path: "/2015-01-01/packages",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreatePackageRequest.mapFields(
        FxStruct_pick([
          "PackageName",
          "PackageType",
          "PackageSource",
          "PackageDescription",
        ]),
      ),
    },
    input: Schemas_CreatePackageRequest,
    output: Schemas_CreatePackageResponseContent,
    errors: [
      elasticsearchServiceErrorAccessDeniedException,
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorInvalidTypeException,
      elasticsearchServiceErrorLimitExceededException,
      elasticsearchServiceErrorResourceAlreadyExistsException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const createVpcEndpointOperation = () =>
  ({
    name: "CreateVpcEndpoint",
    method: "POST",
    path: "/2015-01-01/es/vpcEndpoints",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateVpcEndpointRequest.mapFields(
        FxStruct_pick(["VpcOptions", "ClientToken", "DomainArn"]),
      ),
    },
    input: Schemas_CreateVpcEndpointRequest,
    output: Schemas_CreateVpcEndpointResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorConflictException,
      elasticsearchServiceErrorDisabledOperationException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorLimitExceededException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const deleteElasticsearchDomainOperation = () =>
  ({
    name: "DeleteElasticsearchDomain",
    method: "DELETE",
    path: "/2015-01-01/es/domain/:DomainName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteElasticsearchDomainRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
    },
    input: Schemas_DeleteElasticsearchDomainRequest,
    output: Schemas_DeleteElasticsearchDomainResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const deleteElasticsearchServiceRoleOperation = () =>
  ({
    name: "DeleteElasticsearchServiceRole",
    method: "DELETE",
    path: "/2015-01-01/es/role",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: HttpApiSchema_Empty(200),
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const deleteInboundCrossClusterSearchConnectionOperation = () =>
  ({
    name: "DeleteInboundCrossClusterSearchConnection",
    method: "DELETE",
    path: "/2015-01-01/es/ccs/inboundConnection/:CrossClusterSearchConnectionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_DeleteInboundCrossClusterSearchConnectionRequest.mapFields(
          FxStruct_pick(["CrossClusterSearchConnectionId"]),
        ),
    },
    input: Schemas_DeleteInboundCrossClusterSearchConnectionRequest,
    output: Schemas_DeleteInboundCrossClusterSearchConnectionResponseContent,
    errors: [
      elasticsearchServiceErrorDisabledOperationException,
      elasticsearchServiceErrorResourceNotFoundException,
    ],
  }) as const;

const deleteOutboundCrossClusterSearchConnectionOperation = () =>
  ({
    name: "DeleteOutboundCrossClusterSearchConnection",
    method: "DELETE",
    path: "/2015-01-01/es/ccs/outboundConnection/:CrossClusterSearchConnectionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_DeleteOutboundCrossClusterSearchConnectionRequest.mapFields(
          FxStruct_pick(["CrossClusterSearchConnectionId"]),
        ),
    },
    input: Schemas_DeleteOutboundCrossClusterSearchConnectionRequest,
    output: Schemas_DeleteOutboundCrossClusterSearchConnectionResponseContent,
    errors: [
      elasticsearchServiceErrorDisabledOperationException,
      elasticsearchServiceErrorResourceNotFoundException,
    ],
  }) as const;

const deletePackageOperation = () =>
  ({
    name: "DeletePackage",
    method: "DELETE",
    path: "/2015-01-01/packages/:PackageID",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeletePackageRequest.mapFields(
        FxStruct_pick(["PackageID"]),
      ),
    },
    input: Schemas_DeletePackageRequest,
    output: Schemas_DeletePackageResponseContent,
    errors: [
      elasticsearchServiceErrorAccessDeniedException,
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorConflictException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const deleteVpcEndpointOperation = () =>
  ({
    name: "DeleteVpcEndpoint",
    method: "DELETE",
    path: "/2015-01-01/es/vpcEndpoints/:VpcEndpointId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteVpcEndpointRequest.mapFields(
        FxStruct_pick(["VpcEndpointId"]),
      ),
    },
    input: Schemas_DeleteVpcEndpointRequest,
    output: Schemas_DeleteVpcEndpointResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorDisabledOperationException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
    ],
  }) as const;

const describeDomainAutoTunesOperation = () =>
  ({
    name: "DescribeDomainAutoTunes",
    method: "GET",
    path: "/2015-01-01/es/domain/:DomainName/autoTunes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeDomainAutoTunesRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_DescribeDomainAutoTunesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_DescribeDomainAutoTunesRequest,
    output: Schemas_DescribeDomainAutoTunesResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const describeDomainChangeProgressOperation = () =>
  ({
    name: "DescribeDomainChangeProgress",
    method: "GET",
    path: "/2015-01-01/es/domain/:DomainName/progress",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeDomainChangeProgressRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_DescribeDomainChangeProgressRequest.mapFields(
        FxStruct_pick(["ChangeId"]),
      ).pipe(
        FxSchema_encodeKeys({
          ChangeId: "changeid",
        }),
      ),
    },
    input: Schemas_DescribeDomainChangeProgressRequest,
    output: Schemas_DescribeDomainChangeProgressResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const describeElasticsearchDomainOperation = () =>
  ({
    name: "DescribeElasticsearchDomain",
    method: "GET",
    path: "/2015-01-01/es/domain/:DomainName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeElasticsearchDomainRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
    },
    input: Schemas_DescribeElasticsearchDomainRequest,
    output: Schemas_DescribeElasticsearchDomainResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const describeElasticsearchDomainConfigOperation = () =>
  ({
    name: "DescribeElasticsearchDomainConfig",
    method: "GET",
    path: "/2015-01-01/es/domain/:DomainName/config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeElasticsearchDomainConfigRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
    },
    input: Schemas_DescribeElasticsearchDomainConfigRequest,
    output: Schemas_DescribeElasticsearchDomainConfigResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const describeElasticsearchDomainsOperation = () =>
  ({
    name: "DescribeElasticsearchDomains",
    method: "POST",
    path: "/2015-01-01/es/domain-info",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeElasticsearchDomainsRequest.mapFields(
        FxStruct_pick(["DomainNames"]),
      ),
    },
    input: Schemas_DescribeElasticsearchDomainsRequest,
    output: Schemas_DescribeElasticsearchDomainsResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const describeElasticsearchInstanceTypeLimitsOperation = () =>
  ({
    name: "DescribeElasticsearchInstanceTypeLimits",
    method: "GET",
    path: "/2015-01-01/es/instanceTypeLimits/:ElasticsearchVersion/:InstanceType",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeElasticsearchInstanceTypeLimitsRequest.mapFields(
        FxStruct_pick(["ElasticsearchVersion", "InstanceType"]),
      ),
      query: Schemas_DescribeElasticsearchInstanceTypeLimitsRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ).pipe(
        FxSchema_encodeKeys({
          DomainName: "domainName",
        }),
      ),
    },
    input: Schemas_DescribeElasticsearchInstanceTypeLimitsRequest,
    output: Schemas_DescribeElasticsearchInstanceTypeLimitsResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorInvalidTypeException,
      elasticsearchServiceErrorLimitExceededException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const describeInboundCrossClusterSearchConnectionsOperation = () =>
  ({
    name: "DescribeInboundCrossClusterSearchConnections",
    method: "POST",
    path: "/2015-01-01/es/ccs/inboundConnection/search",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload:
        Schemas_DescribeInboundCrossClusterSearchConnectionsRequest.mapFields(
          FxStruct_pick(["Filters", "NextToken", "MaxResults"]),
        ),
    },
    input: Schemas_DescribeInboundCrossClusterSearchConnectionsRequest,
    output: Schemas_DescribeInboundCrossClusterSearchConnectionsResponseContent,
    errors: [
      elasticsearchServiceErrorDisabledOperationException,
      elasticsearchServiceErrorInvalidPaginationTokenException,
    ],
  }) as const;

const describeOutboundCrossClusterSearchConnectionsOperation = () =>
  ({
    name: "DescribeOutboundCrossClusterSearchConnections",
    method: "POST",
    path: "/2015-01-01/es/ccs/outboundConnection/search",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload:
        Schemas_DescribeOutboundCrossClusterSearchConnectionsRequest.mapFields(
          FxStruct_pick(["Filters", "NextToken", "MaxResults"]),
        ),
    },
    input: Schemas_DescribeOutboundCrossClusterSearchConnectionsRequest,
    output:
      Schemas_DescribeOutboundCrossClusterSearchConnectionsResponseContent,
    errors: [
      elasticsearchServiceErrorDisabledOperationException,
      elasticsearchServiceErrorInvalidPaginationTokenException,
    ],
  }) as const;

const describePackagesOperation = () =>
  ({
    name: "DescribePackages",
    method: "POST",
    path: "/2015-01-01/packages/describe",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribePackagesRequest.mapFields(
        FxStruct_pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_DescribePackagesRequest,
    output: Schemas_DescribePackagesResponseContent,
    errors: [
      elasticsearchServiceErrorAccessDeniedException,
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const describeReservedElasticsearchInstanceOfferingsOperation = () =>
  ({
    name: "DescribeReservedElasticsearchInstanceOfferings",
    method: "GET",
    path: "/2015-01-01/es/reservedInstanceOfferings",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query:
        Schemas_DescribeReservedElasticsearchInstanceOfferingsRequest.mapFields(
          FxStruct_pick([
            "NextToken",
            "MaxResults",
            "ReservedElasticsearchInstanceOfferingId",
          ]),
        ).pipe(
          FxSchema_encodeKeys({
            NextToken: "nextToken",
            MaxResults: "maxResults",
            ReservedElasticsearchInstanceOfferingId: "offeringId",
          }),
        ),
    },
    input: Schemas_DescribeReservedElasticsearchInstanceOfferingsRequest,
    output:
      Schemas_DescribeReservedElasticsearchInstanceOfferingsResponseContent,
    errors: [
      elasticsearchServiceErrorDisabledOperationException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const describeReservedElasticsearchInstancesOperation = () =>
  ({
    name: "DescribeReservedElasticsearchInstances",
    method: "GET",
    path: "/2015-01-01/es/reservedInstances",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_DescribeReservedElasticsearchInstancesRequest.mapFields(
        FxStruct_pick([
          "NextToken",
          "ReservedElasticsearchInstanceId",
          "MaxResults",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          ReservedElasticsearchInstanceId: "reservationId",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_DescribeReservedElasticsearchInstancesRequest,
    output: Schemas_DescribeReservedElasticsearchInstancesResponseContent,
    errors: [
      elasticsearchServiceErrorDisabledOperationException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const describeVpcEndpointsOperation = () =>
  ({
    name: "DescribeVpcEndpoints",
    method: "POST",
    path: "/2015-01-01/es/vpcEndpoints/describe",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeVpcEndpointsRequest.mapFields(
        FxStruct_pick(["VpcEndpointIds"]),
      ),
    },
    input: Schemas_DescribeVpcEndpointsRequest,
    output: Schemas_DescribeVpcEndpointsResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorDisabledOperationException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const dissociatePackageOperation = () =>
  ({
    name: "DissociatePackage",
    method: "POST",
    path: "/2015-01-01/packages/dissociate/:PackageID/:DomainName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DissociatePackageRequest.mapFields(
        FxStruct_pick(["DomainName", "PackageID"]),
      ),
    },
    input: Schemas_DissociatePackageRequest,
    output: Schemas_DissociatePackageResponseContent,
    errors: [
      elasticsearchServiceErrorAccessDeniedException,
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorConflictException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const getCompatibleElasticsearchVersionsOperation = () =>
  ({
    name: "GetCompatibleElasticsearchVersions",
    method: "GET",
    path: "/2015-01-01/es/compatibleVersions",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetCompatibleElasticsearchVersionsRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ).pipe(
        FxSchema_encodeKeys({
          DomainName: "domainName",
        }),
      ),
    },
    input: Schemas_GetCompatibleElasticsearchVersionsRequest,
    output: Schemas_GetCompatibleElasticsearchVersionsResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorDisabledOperationException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const getPackageVersionHistoryOperation = () =>
  ({
    name: "GetPackageVersionHistory",
    method: "GET",
    path: "/2015-01-01/packages/:PackageID/history",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPackageVersionHistoryRequest.mapFields(
        FxStruct_pick(["PackageID"]),
      ),
      query: Schemas_GetPackageVersionHistoryRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_GetPackageVersionHistoryRequest,
    output: Schemas_GetPackageVersionHistoryResponseContent,
    errors: [
      elasticsearchServiceErrorAccessDeniedException,
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const getUpgradeHistoryOperation = () =>
  ({
    name: "GetUpgradeHistory",
    method: "GET",
    path: "/2015-01-01/es/upgradeDomain/:DomainName/history",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetUpgradeHistoryRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_GetUpgradeHistoryRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_GetUpgradeHistoryRequest,
    output: Schemas_GetUpgradeHistoryResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorDisabledOperationException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const getUpgradeStatusOperation = () =>
  ({
    name: "GetUpgradeStatus",
    method: "GET",
    path: "/2015-01-01/es/upgradeDomain/:DomainName/status",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetUpgradeStatusRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
    },
    input: Schemas_GetUpgradeStatusRequest,
    output: Schemas_GetUpgradeStatusResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorDisabledOperationException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const listDomainNamesOperation = () =>
  ({
    name: "ListDomainNames",
    method: "GET",
    path: "/2015-01-01/domain",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDomainNamesRequest.mapFields(
        FxStruct_pick(["EngineType"]),
      ).pipe(
        FxSchema_encodeKeys({
          EngineType: "engineType",
        }),
      ),
    },
    input: Schemas_ListDomainNamesRequest,
    output: Schemas_ListDomainNamesResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const listDomainsForPackageOperation = () =>
  ({
    name: "ListDomainsForPackage",
    method: "GET",
    path: "/2015-01-01/packages/:PackageID/domains",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDomainsForPackageRequest.mapFields(
        FxStruct_pick(["PackageID"]),
      ),
      query: Schemas_ListDomainsForPackageRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListDomainsForPackageRequest,
    output: Schemas_ListDomainsForPackageResponseContent,
    errors: [
      elasticsearchServiceErrorAccessDeniedException,
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const listElasticsearchInstanceTypesOperation = () =>
  ({
    name: "ListElasticsearchInstanceTypes",
    method: "GET",
    path: "/2015-01-01/es/instanceTypes/:ElasticsearchVersion",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListElasticsearchInstanceTypesRequest.mapFields(
        FxStruct_pick(["ElasticsearchVersion"]),
      ),
      query: Schemas_ListElasticsearchInstanceTypesRequest.mapFields(
        FxStruct_pick(["NextToken", "DomainName", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          DomainName: "domainName",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListElasticsearchInstanceTypesRequest,
    output: Schemas_ListElasticsearchInstanceTypesResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const listElasticsearchVersionsOperation = () =>
  ({
    name: "ListElasticsearchVersions",
    method: "GET",
    path: "/2015-01-01/es/versions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListElasticsearchVersionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListElasticsearchVersionsRequest,
    output: Schemas_ListElasticsearchVersionsResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const listPackagesForDomainOperation = () =>
  ({
    name: "ListPackagesForDomain",
    method: "GET",
    path: "/2015-01-01/domain/:DomainName/packages",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListPackagesForDomainRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_ListPackagesForDomainRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListPackagesForDomainRequest,
    output: Schemas_ListPackagesForDomainResponseContent,
    errors: [
      elasticsearchServiceErrorAccessDeniedException,
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const listTagsOperation = () =>
  ({
    name: "ListTags",
    method: "GET",
    path: "/2015-01-01/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTagsRequest.mapFields(FxStruct_pick(["ARN"])).pipe(
        FxSchema_encodeKeys({
          ARN: "arn",
        }),
      ),
    },
    input: Schemas_ListTagsRequest,
    output: Schemas_ListTagsResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const listVpcEndpointAccessOperation = () =>
  ({
    name: "ListVpcEndpointAccess",
    method: "GET",
    path: "/2015-01-01/es/domain/:DomainName/listVpcEndpointAccess",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListVpcEndpointAccessRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_ListVpcEndpointAccessRequest.mapFields(
        FxStruct_pick(["NextToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
        }),
      ),
    },
    input: Schemas_ListVpcEndpointAccessRequest,
    output: Schemas_ListVpcEndpointAccessResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorDisabledOperationException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
    ],
  }) as const;

const listVpcEndpointsOperation = () =>
  ({
    name: "ListVpcEndpoints",
    method: "GET",
    path: "/2015-01-01/es/vpcEndpoints",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListVpcEndpointsRequest.mapFields(
        FxStruct_pick(["NextToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
        }),
      ),
    },
    input: Schemas_ListVpcEndpointsRequest,
    output: Schemas_ListVpcEndpointsResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorDisabledOperationException,
      elasticsearchServiceErrorInternalException,
    ],
  }) as const;

const listVpcEndpointsForDomainOperation = () =>
  ({
    name: "ListVpcEndpointsForDomain",
    method: "GET",
    path: "/2015-01-01/es/domain/:DomainName/vpcEndpoints",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListVpcEndpointsForDomainRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_ListVpcEndpointsForDomainRequest.mapFields(
        FxStruct_pick(["NextToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
        }),
      ),
    },
    input: Schemas_ListVpcEndpointsForDomainRequest,
    output: Schemas_ListVpcEndpointsForDomainResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorDisabledOperationException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
    ],
  }) as const;

const purchaseReservedElasticsearchInstanceOfferingOperation = () =>
  ({
    name: "PurchaseReservedElasticsearchInstanceOffering",
    method: "POST",
    path: "/2015-01-01/es/purchaseReservedInstanceOffering",
    rest: {
      status: 200,
    },
    requestFields: {
      payload:
        Schemas_PurchaseReservedElasticsearchInstanceOfferingRequest.mapFields(
          FxStruct_pick([
            "InstanceCount",
            "ReservedElasticsearchInstanceOfferingId",
            "ReservationName",
          ]),
        ),
    },
    input: Schemas_PurchaseReservedElasticsearchInstanceOfferingRequest,
    output:
      Schemas_PurchaseReservedElasticsearchInstanceOfferingResponseContent,
    errors: [
      elasticsearchServiceErrorDisabledOperationException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorLimitExceededException,
      elasticsearchServiceErrorResourceAlreadyExistsException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const rejectInboundCrossClusterSearchConnectionOperation = () =>
  ({
    name: "RejectInboundCrossClusterSearchConnection",
    method: "PUT",
    path: "/2015-01-01/es/ccs/inboundConnection/:CrossClusterSearchConnectionId/reject",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_RejectInboundCrossClusterSearchConnectionRequest.mapFields(
          FxStruct_pick(["CrossClusterSearchConnectionId"]),
        ),
    },
    input: Schemas_RejectInboundCrossClusterSearchConnectionRequest,
    output: Schemas_RejectInboundCrossClusterSearchConnectionResponseContent,
    errors: [
      elasticsearchServiceErrorDisabledOperationException,
      elasticsearchServiceErrorResourceNotFoundException,
    ],
  }) as const;

const removeTagsOperation = () =>
  ({
    name: "RemoveTags",
    method: "POST",
    path: "/2015-01-01/tags-removal",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RemoveTagsRequest.mapFields(
        FxStruct_pick(["ARN", "TagKeys"]),
      ),
    },
    input: Schemas_RemoveTagsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const revokeVpcEndpointAccessOperation = () =>
  ({
    name: "RevokeVpcEndpointAccess",
    method: "POST",
    path: "/2015-01-01/es/domain/:DomainName/revokeVpcEndpointAccess",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RevokeVpcEndpointAccessRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_RevokeVpcEndpointAccessRequest.mapFields(
        FxStruct_pick(["Account"]),
      ),
    },
    input: Schemas_RevokeVpcEndpointAccessRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorDisabledOperationException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const startElasticsearchServiceSoftwareUpdateOperation = () =>
  ({
    name: "StartElasticsearchServiceSoftwareUpdate",
    method: "POST",
    path: "/2015-01-01/es/serviceSoftwareUpdate/start",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartElasticsearchServiceSoftwareUpdateRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
    },
    input: Schemas_StartElasticsearchServiceSoftwareUpdateRequest,
    output: Schemas_StartElasticsearchServiceSoftwareUpdateResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const updateElasticsearchDomainConfigOperation = () =>
  ({
    name: "UpdateElasticsearchDomainConfig",
    method: "POST",
    path: "/2015-01-01/es/domain/:DomainName/config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateElasticsearchDomainConfigRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_UpdateElasticsearchDomainConfigRequest.mapFields(
        FxStruct_pick([
          "ElasticsearchClusterConfig",
          "AutoTuneOptions",
          "EngineMode",
          "LogPublishingOptions",
          "DryRun",
          "SnapshotOptions",
          "VPCOptions",
          "AutomatedSnapshotPauseOptions",
          "UseCase",
          "NodeToNodeEncryptionOptions",
          "DeploymentStrategyOptions",
          "AccessPolicies",
          "DomainEndpointOptions",
          "CognitoOptions",
          "AdvancedOptions",
          "AdvancedSecurityOptions",
          "EBSOptions",
          "EncryptionAtRestOptions",
        ]),
      ),
    },
    input: Schemas_UpdateElasticsearchDomainConfigRequest,
    output: Schemas_UpdateElasticsearchDomainConfigResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorInvalidTypeException,
      elasticsearchServiceErrorLimitExceededException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const updatePackageOperation = () =>
  ({
    name: "UpdatePackage",
    method: "POST",
    path: "/2015-01-01/packages/update",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdatePackageRequest.mapFields(
        FxStruct_pick([
          "CommitMessage",
          "PackageSource",
          "PackageID",
          "PackageDescription",
        ]),
      ),
    },
    input: Schemas_UpdatePackageRequest,
    output: Schemas_UpdatePackageResponseContent,
    errors: [
      elasticsearchServiceErrorAccessDeniedException,
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorLimitExceededException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const updateVpcEndpointOperation = () =>
  ({
    name: "UpdateVpcEndpoint",
    method: "POST",
    path: "/2015-01-01/es/vpcEndpoints/update",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateVpcEndpointRequest.mapFields(
        FxStruct_pick(["VpcOptions", "VpcEndpointId"]),
      ),
    },
    input: Schemas_UpdateVpcEndpointRequest,
    output: Schemas_UpdateVpcEndpointResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorConflictException,
      elasticsearchServiceErrorDisabledOperationException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const upgradeElasticsearchDomainOperation = () =>
  ({
    name: "UpgradeElasticsearchDomain",
    method: "POST",
    path: "/2015-01-01/es/upgradeDomain",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpgradeElasticsearchDomainRequest.mapFields(
        FxStruct_pick(["TargetVersion", "PerformCheckOnly", "DomainName"]),
      ),
    },
    input: Schemas_UpgradeElasticsearchDomainRequest,
    output: Schemas_UpgradeElasticsearchDomainResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorDisabledOperationException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceAlreadyExistsException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

/** Allows the destination domain owner to accept an inbound cross-cluster search connection request. */
export const makeAcceptInboundCrossClusterSearchConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      acceptInboundCrossClusterSearchConnectionOperation(),
    ),
  );

/** Attaches tags to an existing Elasticsearch domain. Tags are a set of case-sensitive key value pairs. An Elasticsearch domain may have up to 10 tags. See Tagging Amazon Elasticsearch Service Domains for more information. Success means AWS accepted the request. */
export const makeAddTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(addTagsOperation()),
  );

/** Associates a package with an Amazon ES domain. */
export const makeAssociatePackage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(associatePackageOperation()),
  );

/** Provides access to an Amazon OpenSearch Service domain through the use of an interface VPC endpoint. */
export const makeAuthorizeVpcEndpointAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      authorizeVpcEndpointAccessOperation(),
    ),
  );

/** Cancels a pending configuration change on an Amazon OpenSearch Service domain. */
export const makeCancelDomainConfigChange = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      cancelDomainConfigChangeOperation(),
    ),
  );

/** Cancels a scheduled service software update for an Amazon ES domain. You can only perform this operation before the AutomatedUpdateDate and when the UpdateStatus is in the PENDING_UPDATE state. */
export const makeCancelElasticsearchServiceSoftwareUpdate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      cancelElasticsearchServiceSoftwareUpdateOperation(),
    ),
  );

/** Creates a new Elasticsearch domain. For more information, see Creating Elasticsearch Domains in the Amazon Elasticsearch Service Developer Guide. */
export const makeCreateElasticsearchDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      createElasticsearchDomainOperation(),
    ),
  );

/** Creates a new cross-cluster search connection from a source domain to a destination domain. */
export const makeCreateOutboundCrossClusterSearchConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      createOutboundCrossClusterSearchConnectionOperation(),
    ),
  );

/** Create a package for use with Amazon ES domains. */
export const makeCreatePackage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(createPackageOperation()),
  );

/** Creates an Amazon OpenSearch Service-managed VPC endpoint. */
export const makeCreateVpcEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      createVpcEndpointOperation(),
    ),
  );

/** Permanently deletes the specified Elasticsearch domain and all of its data. Once a domain is deleted, it cannot be recovered. */
export const makeDeleteElasticsearchDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      deleteElasticsearchDomainOperation(),
    ),
  );

/** Deletes the service-linked role that Elasticsearch Service uses to manage and maintain VPC domains. Role deletion will fail if any existing VPC domains use the role. You must delete any such Elasticsearch domains before deleting the role. See Deleting Elasticsearch Service Role in VPC Endpoints for Amazon Elasticsearch Service Domains. Success means AWS accepted the request. */
export const makeDeleteElasticsearchServiceRole = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      deleteElasticsearchServiceRoleOperation(),
    ),
  );

/** Allows the destination domain owner to delete an existing inbound cross-cluster search connection. */
export const makeDeleteInboundCrossClusterSearchConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      deleteInboundCrossClusterSearchConnectionOperation(),
    ),
  );

/** Allows the source domain owner to delete an existing outbound cross-cluster search connection. */
export const makeDeleteOutboundCrossClusterSearchConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      deleteOutboundCrossClusterSearchConnectionOperation(),
    ),
  );

/** Delete the package. */
export const makeDeletePackage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(deletePackageOperation()),
  );

/** Deletes an Amazon OpenSearch Service-managed interface VPC endpoint. */
export const makeDeleteVpcEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      deleteVpcEndpointOperation(),
    ),
  );

/** Provides scheduled Auto-Tune action details for the Elasticsearch domain, such as Auto-Tune action type, description, severity, and scheduled date. This call returns one page. Use describeDomainAutoTunesPages to read subsequent pages. */
export const makeDescribeDomainAutoTunes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      describeDomainAutoTunesOperation(),
    ),
  );

/** Returns information about the current blue/green deployment happening on a domain, including a change ID, status, and progress stages. */
export const makeDescribeDomainChangeProgress = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      describeDomainChangeProgressOperation(),
    ),
  );

/** Returns domain configuration information about the specified Elasticsearch domain, including the domain ID, domain endpoint, and domain ARN. */
export const makeDescribeElasticsearchDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      describeElasticsearchDomainOperation(),
    ),
  );

/** Provides cluster configuration information about the specified Elasticsearch domain, such as the state, creation date, update version, and update date for cluster options. */
export const makeDescribeElasticsearchDomainConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      describeElasticsearchDomainConfigOperation(),
    ),
  );

/** Returns domain configuration information about the specified Elasticsearch domains, including the domain ID, domain endpoint, and domain ARN. */
export const makeDescribeElasticsearchDomains = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      describeElasticsearchDomainsOperation(),
    ),
  );

/** Describe Elasticsearch Limits for a given InstanceType and ElasticsearchVersion. When modifying existing Domain, specify the DomainName to know what Limits are supported for modifying. */
export const makeDescribeElasticsearchInstanceTypeLimits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      describeElasticsearchInstanceTypeLimitsOperation(),
    ),
  );

/** Lists all the inbound cross-cluster search connections for a destination domain. This call returns one page. Use describeInboundCrossClusterSearchConnectionsPages to read subsequent pages. */
export const makeDescribeInboundCrossClusterSearchConnections = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      describeInboundCrossClusterSearchConnectionsOperation(),
    ),
  );

/** Lists all the outbound cross-cluster search connections for a source domain. This call returns one page. Use describeOutboundCrossClusterSearchConnectionsPages to read subsequent pages. */
export const makeDescribeOutboundCrossClusterSearchConnections = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      describeOutboundCrossClusterSearchConnectionsOperation(),
    ),
  );

/** Describes all packages available to Amazon ES. Includes options for filtering, limiting the number of results, and pagination. This call returns one page. Use describePackagesPages to read subsequent pages. */
export const makeDescribePackages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(describePackagesOperation()),
  );

/** Lists available reserved Elasticsearch instance offerings. This call returns one page. Use describeReservedElasticsearchInstanceOfferingsPages to read subsequent pages. */
export const makeDescribeReservedElasticsearchInstanceOfferings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      describeReservedElasticsearchInstanceOfferingsOperation(),
    ),
  );

/** Returns information about reserved Elasticsearch instances for this account. This call returns one page. Use describeReservedElasticsearchInstancesPages to read subsequent pages. */
export const makeDescribeReservedElasticsearchInstances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      describeReservedElasticsearchInstancesOperation(),
    ),
  );

/** Describes one or more Amazon OpenSearch Service-managed VPC endpoints. */
export const makeDescribeVpcEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      describeVpcEndpointsOperation(),
    ),
  );

/** Dissociates a package from the Amazon ES domain. */
export const makeDissociatePackage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      dissociatePackageOperation(),
    ),
  );

/** Returns a list of upgrade compatible Elastisearch versions. You can optionally pass a DomainName to get all upgrade compatible Elasticsearch versions for that specific domain. */
export const makeGetCompatibleElasticsearchVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      getCompatibleElasticsearchVersionsOperation(),
    ),
  );

/** Returns a list of versions of the package, along with their creation time and commit message. This call returns one page. Use getPackageVersionHistoryPages to read subsequent pages. */
export const makeGetPackageVersionHistory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      getPackageVersionHistoryOperation(),
    ),
  );

/** Retrieves the complete history of the last 10 upgrades that were performed on the domain. This call returns one page. Use getUpgradeHistoryPages to read subsequent pages. */
export const makeGetUpgradeHistory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      getUpgradeHistoryOperation(),
    ),
  );

/** Retrieves the latest status of the last upgrade or upgrade eligibility check that was performed on the domain. */
export const makeGetUpgradeStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(getUpgradeStatusOperation()),
  );

/** Returns the name of all Elasticsearch domains owned by the current user's account. */
export const makeListDomainNames = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(listDomainNamesOperation()),
  );

/** Lists all Amazon ES domains associated with the package. This call returns one page. Use listDomainsForPackagePages to read subsequent pages. */
export const makeListDomainsForPackage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      listDomainsForPackageOperation(),
    ),
  );

/** List all Elasticsearch instance types that are supported for given ElasticsearchVersion This call returns one page. Use listElasticsearchInstanceTypesPages to read subsequent pages. */
export const makeListElasticsearchInstanceTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      listElasticsearchInstanceTypesOperation(),
    ),
  );

/** List all supported Elasticsearch versions This call returns one page. Use listElasticsearchVersionsPages to read subsequent pages. */
export const makeListElasticsearchVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      listElasticsearchVersionsOperation(),
    ),
  );

/** Lists all packages associated with the Amazon ES domain. This call returns one page. Use listPackagesForDomainPages to read subsequent pages. */
export const makeListPackagesForDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      listPackagesForDomainOperation(),
    ),
  );

/** Returns all tags for the given Elasticsearch domain. */
export const makeListTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(listTagsOperation()),
  );

/** Retrieves information about each principal that is allowed to access a given Amazon OpenSearch Service domain through the use of an interface VPC endpoint. */
export const makeListVpcEndpointAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      listVpcEndpointAccessOperation(),
    ),
  );

/** Retrieves all Amazon OpenSearch Service-managed VPC endpoints in the current account and Region. */
export const makeListVpcEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(listVpcEndpointsOperation()),
  );

/** Retrieves all Amazon OpenSearch Service-managed VPC endpoints associated with a particular domain. */
export const makeListVpcEndpointsForDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      listVpcEndpointsForDomainOperation(),
    ),
  );

/** Allows you to purchase reserved Elasticsearch instances. */
export const makePurchaseReservedElasticsearchInstanceOffering = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      purchaseReservedElasticsearchInstanceOfferingOperation(),
    ),
  );

/** Allows the destination domain owner to reject an inbound cross-cluster search connection request. */
export const makeRejectInboundCrossClusterSearchConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      rejectInboundCrossClusterSearchConnectionOperation(),
    ),
  );

/** Removes the specified set of tags from the specified Elasticsearch domain. Success means AWS accepted the request. */
export const makeRemoveTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(removeTagsOperation()),
  );

/** Revokes access to an Amazon OpenSearch Service domain that was provided through an interface VPC endpoint. Success means AWS accepted the request. */
export const makeRevokeVpcEndpointAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      revokeVpcEndpointAccessOperation(),
    ),
  );

/** Schedules a service software update for an Amazon ES domain. */
export const makeStartElasticsearchServiceSoftwareUpdate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      startElasticsearchServiceSoftwareUpdateOperation(),
    ),
  );

/** Modifies the cluster configuration of the specified Elasticsearch domain, setting as setting the instance type and the number of instances. */
export const makeUpdateElasticsearchDomainConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      updateElasticsearchDomainConfigOperation(),
    ),
  );

/** Updates a package for use with Amazon ES domains. */
export const makeUpdatePackage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(updatePackageOperation()),
  );

/** Modifies an Amazon OpenSearch Service-managed interface VPC endpoint. */
export const makeUpdateVpcEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      updateVpcEndpointOperation(),
    ),
  );

/** Allows you to either upgrade your domain or perform an Upgrade eligibility check to a compatible Elasticsearch version. */
export const makeUpgradeElasticsearchDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      upgradeElasticsearchDomainOperation(),
    ),
  );

/** The makeElasticsearchServiceClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeElasticsearchServiceClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(elasticsearchServiceService);
    const bindOperationPages = aws.bindOperationPages(
      elasticsearchServiceService,
    );
    const describeDomainAutoTunesOperationDefinition =
      describeDomainAutoTunesOperation();
    const describeInboundCrossClusterSearchConnectionsOperationDefinition =
      describeInboundCrossClusterSearchConnectionsOperation();
    const describeOutboundCrossClusterSearchConnectionsOperationDefinition =
      describeOutboundCrossClusterSearchConnectionsOperation();
    const describePackagesOperationDefinition = describePackagesOperation();
    const describeReservedElasticsearchInstanceOfferingsOperationDefinition =
      describeReservedElasticsearchInstanceOfferingsOperation();
    const describeReservedElasticsearchInstancesOperationDefinition =
      describeReservedElasticsearchInstancesOperation();
    const getPackageVersionHistoryOperationDefinition =
      getPackageVersionHistoryOperation();
    const getUpgradeHistoryOperationDefinition = getUpgradeHistoryOperation();
    const listDomainsForPackageOperationDefinition =
      listDomainsForPackageOperation();
    const listElasticsearchInstanceTypesOperationDefinition =
      listElasticsearchInstanceTypesOperation();
    const listElasticsearchVersionsOperationDefinition =
      listElasticsearchVersionsOperation();
    const listPackagesForDomainOperationDefinition =
      listPackagesForDomainOperation();
    return {
      /** Allows the destination domain owner to accept an inbound cross-cluster search connection request. */
      acceptInboundCrossClusterSearchConnection: bindOperation(
        acceptInboundCrossClusterSearchConnectionOperation(),
      ),
      /** Attaches tags to an existing Elasticsearch domain. Tags are a set of case-sensitive key value pairs. An Elasticsearch domain may have up to 10 tags. See Tagging Amazon Elasticsearch Service Domains for more information. Success means AWS accepted the request. */
      addTags: bindOperation(addTagsOperation()),
      /** Associates a package with an Amazon ES domain. */
      associatePackage: bindOperation(associatePackageOperation()),
      /** Provides access to an Amazon OpenSearch Service domain through the use of an interface VPC endpoint. */
      authorizeVpcEndpointAccess: bindOperation(
        authorizeVpcEndpointAccessOperation(),
      ),
      /** Cancels a pending configuration change on an Amazon OpenSearch Service domain. */
      cancelDomainConfigChange: bindOperation(
        cancelDomainConfigChangeOperation(),
      ),
      /** Cancels a scheduled service software update for an Amazon ES domain. You can only perform this operation before the AutomatedUpdateDate and when the UpdateStatus is in the PENDING_UPDATE state. */
      cancelElasticsearchServiceSoftwareUpdate: bindOperation(
        cancelElasticsearchServiceSoftwareUpdateOperation(),
      ),
      /** Creates a new Elasticsearch domain. For more information, see Creating Elasticsearch Domains in the Amazon Elasticsearch Service Developer Guide. */
      createElasticsearchDomain: bindOperation(
        createElasticsearchDomainOperation(),
      ),
      /** Creates a new cross-cluster search connection from a source domain to a destination domain. */
      createOutboundCrossClusterSearchConnection: bindOperation(
        createOutboundCrossClusterSearchConnectionOperation(),
      ),
      /** Create a package for use with Amazon ES domains. */
      createPackage: bindOperation(createPackageOperation()),
      /** Creates an Amazon OpenSearch Service-managed VPC endpoint. */
      createVpcEndpoint: bindOperation(createVpcEndpointOperation()),
      /** Permanently deletes the specified Elasticsearch domain and all of its data. Once a domain is deleted, it cannot be recovered. */
      deleteElasticsearchDomain: bindOperation(
        deleteElasticsearchDomainOperation(),
      ),
      /** Deletes the service-linked role that Elasticsearch Service uses to manage and maintain VPC domains. Role deletion will fail if any existing VPC domains use the role. You must delete any such Elasticsearch domains before deleting the role. See Deleting Elasticsearch Service Role in VPC Endpoints for Amazon Elasticsearch Service Domains. Success means AWS accepted the request. */
      deleteElasticsearchServiceRole: bindOperation(
        deleteElasticsearchServiceRoleOperation(),
      ),
      /** Allows the destination domain owner to delete an existing inbound cross-cluster search connection. */
      deleteInboundCrossClusterSearchConnection: bindOperation(
        deleteInboundCrossClusterSearchConnectionOperation(),
      ),
      /** Allows the source domain owner to delete an existing outbound cross-cluster search connection. */
      deleteOutboundCrossClusterSearchConnection: bindOperation(
        deleteOutboundCrossClusterSearchConnectionOperation(),
      ),
      /** Delete the package. */
      deletePackage: bindOperation(deletePackageOperation()),
      /** Deletes an Amazon OpenSearch Service-managed interface VPC endpoint. */
      deleteVpcEndpoint: bindOperation(deleteVpcEndpointOperation()),
      /** Provides scheduled Auto-Tune action details for the Elasticsearch domain, such as Auto-Tune action type, description, severity, and scheduled date. This call returns one page. Use describeDomainAutoTunesPages to read subsequent pages. */
      describeDomainAutoTunes: bindOperation(
        describeDomainAutoTunesOperationDefinition,
      ),
      /** Returns information about the current blue/green deployment happening on a domain, including a change ID, status, and progress stages. */
      describeDomainChangeProgress: bindOperation(
        describeDomainChangeProgressOperation(),
      ),
      /** Returns domain configuration information about the specified Elasticsearch domain, including the domain ID, domain endpoint, and domain ARN. */
      describeElasticsearchDomain: bindOperation(
        describeElasticsearchDomainOperation(),
      ),
      /** Provides cluster configuration information about the specified Elasticsearch domain, such as the state, creation date, update version, and update date for cluster options. */
      describeElasticsearchDomainConfig: bindOperation(
        describeElasticsearchDomainConfigOperation(),
      ),
      /** Returns domain configuration information about the specified Elasticsearch domains, including the domain ID, domain endpoint, and domain ARN. */
      describeElasticsearchDomains: bindOperation(
        describeElasticsearchDomainsOperation(),
      ),
      /** Describe Elasticsearch Limits for a given InstanceType and ElasticsearchVersion. When modifying existing Domain, specify the DomainName to know what Limits are supported for modifying. */
      describeElasticsearchInstanceTypeLimits: bindOperation(
        describeElasticsearchInstanceTypeLimitsOperation(),
      ),
      /** Lists all the inbound cross-cluster search connections for a destination domain. This call returns one page. Use describeInboundCrossClusterSearchConnectionsPages to read subsequent pages. */
      describeInboundCrossClusterSearchConnections: bindOperation(
        describeInboundCrossClusterSearchConnectionsOperationDefinition,
      ),
      /** Lists all the outbound cross-cluster search connections for a source domain. This call returns one page. Use describeOutboundCrossClusterSearchConnectionsPages to read subsequent pages. */
      describeOutboundCrossClusterSearchConnections: bindOperation(
        describeOutboundCrossClusterSearchConnectionsOperationDefinition,
      ),
      /** Describes all packages available to Amazon ES. Includes options for filtering, limiting the number of results, and pagination. This call returns one page. Use describePackagesPages to read subsequent pages. */
      describePackages: bindOperation(describePackagesOperationDefinition),
      /** Lists available reserved Elasticsearch instance offerings. This call returns one page. Use describeReservedElasticsearchInstanceOfferingsPages to read subsequent pages. */
      describeReservedElasticsearchInstanceOfferings: bindOperation(
        describeReservedElasticsearchInstanceOfferingsOperationDefinition,
      ),
      /** Returns information about reserved Elasticsearch instances for this account. This call returns one page. Use describeReservedElasticsearchInstancesPages to read subsequent pages. */
      describeReservedElasticsearchInstances: bindOperation(
        describeReservedElasticsearchInstancesOperationDefinition,
      ),
      /** Describes one or more Amazon OpenSearch Service-managed VPC endpoints. */
      describeVpcEndpoints: bindOperation(describeVpcEndpointsOperation()),
      /** Dissociates a package from the Amazon ES domain. */
      dissociatePackage: bindOperation(dissociatePackageOperation()),
      /** Returns a list of upgrade compatible Elastisearch versions. You can optionally pass a DomainName to get all upgrade compatible Elasticsearch versions for that specific domain. */
      getCompatibleElasticsearchVersions: bindOperation(
        getCompatibleElasticsearchVersionsOperation(),
      ),
      /** Returns a list of versions of the package, along with their creation time and commit message. This call returns one page. Use getPackageVersionHistoryPages to read subsequent pages. */
      getPackageVersionHistory: bindOperation(
        getPackageVersionHistoryOperationDefinition,
      ),
      /** Retrieves the complete history of the last 10 upgrades that were performed on the domain. This call returns one page. Use getUpgradeHistoryPages to read subsequent pages. */
      getUpgradeHistory: bindOperation(getUpgradeHistoryOperationDefinition),
      /** Retrieves the latest status of the last upgrade or upgrade eligibility check that was performed on the domain. */
      getUpgradeStatus: bindOperation(getUpgradeStatusOperation()),
      /** Returns the name of all Elasticsearch domains owned by the current user's account. */
      listDomainNames: bindOperation(listDomainNamesOperation()),
      /** Lists all Amazon ES domains associated with the package. This call returns one page. Use listDomainsForPackagePages to read subsequent pages. */
      listDomainsForPackage: bindOperation(
        listDomainsForPackageOperationDefinition,
      ),
      /** List all Elasticsearch instance types that are supported for given ElasticsearchVersion This call returns one page. Use listElasticsearchInstanceTypesPages to read subsequent pages. */
      listElasticsearchInstanceTypes: bindOperation(
        listElasticsearchInstanceTypesOperationDefinition,
      ),
      /** List all supported Elasticsearch versions This call returns one page. Use listElasticsearchVersionsPages to read subsequent pages. */
      listElasticsearchVersions: bindOperation(
        listElasticsearchVersionsOperationDefinition,
      ),
      /** Lists all packages associated with the Amazon ES domain. This call returns one page. Use listPackagesForDomainPages to read subsequent pages. */
      listPackagesForDomain: bindOperation(
        listPackagesForDomainOperationDefinition,
      ),
      /** Returns all tags for the given Elasticsearch domain. */
      listTags: bindOperation(listTagsOperation()),
      /** Retrieves information about each principal that is allowed to access a given Amazon OpenSearch Service domain through the use of an interface VPC endpoint. */
      listVpcEndpointAccess: bindOperation(listVpcEndpointAccessOperation()),
      /** Retrieves all Amazon OpenSearch Service-managed VPC endpoints in the current account and Region. */
      listVpcEndpoints: bindOperation(listVpcEndpointsOperation()),
      /** Retrieves all Amazon OpenSearch Service-managed VPC endpoints associated with a particular domain. */
      listVpcEndpointsForDomain: bindOperation(
        listVpcEndpointsForDomainOperation(),
      ),
      /** Allows you to purchase reserved Elasticsearch instances. */
      purchaseReservedElasticsearchInstanceOffering: bindOperation(
        purchaseReservedElasticsearchInstanceOfferingOperation(),
      ),
      /** Allows the destination domain owner to reject an inbound cross-cluster search connection request. */
      rejectInboundCrossClusterSearchConnection: bindOperation(
        rejectInboundCrossClusterSearchConnectionOperation(),
      ),
      /** Removes the specified set of tags from the specified Elasticsearch domain. Success means AWS accepted the request. */
      removeTags: bindOperation(removeTagsOperation()),
      /** Revokes access to an Amazon OpenSearch Service domain that was provided through an interface VPC endpoint. Success means AWS accepted the request. */
      revokeVpcEndpointAccess: bindOperation(
        revokeVpcEndpointAccessOperation(),
      ),
      /** Schedules a service software update for an Amazon ES domain. */
      startElasticsearchServiceSoftwareUpdate: bindOperation(
        startElasticsearchServiceSoftwareUpdateOperation(),
      ),
      /** Modifies the cluster configuration of the specified Elasticsearch domain, setting as setting the instance type and the number of instances. */
      updateElasticsearchDomainConfig: bindOperation(
        updateElasticsearchDomainConfigOperation(),
      ),
      /** Updates a package for use with Amazon ES domains. */
      updatePackage: bindOperation(updatePackageOperation()),
      /** Modifies an Amazon OpenSearch Service-managed interface VPC endpoint. */
      updateVpcEndpoint: bindOperation(updateVpcEndpointOperation()),
      /** Allows you to either upgrade your domain or perform an Upgrade eligibility check to a compatible Elasticsearch version. */
      upgradeElasticsearchDomain: bindOperation(
        upgradeElasticsearchDomainOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeDomainAutoTunesPages: bindOperationPages(
        describeDomainAutoTunesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeInboundCrossClusterSearchConnectionsPages: bindOperationPages(
        describeInboundCrossClusterSearchConnectionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeOutboundCrossClusterSearchConnectionsPages: bindOperationPages(
        describeOutboundCrossClusterSearchConnectionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describePackagesPages: bindOperationPages(
        describePackagesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeReservedElasticsearchInstanceOfferingsPages: bindOperationPages(
        describeReservedElasticsearchInstanceOfferingsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeReservedElasticsearchInstancesPages: bindOperationPages(
        describeReservedElasticsearchInstancesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getPackageVersionHistoryPages: bindOperationPages(
        getPackageVersionHistoryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getUpgradeHistoryPages: bindOperationPages(
        getUpgradeHistoryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDomainsForPackagePages: bindOperationPages(
        listDomainsForPackageOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listElasticsearchInstanceTypesPages: bindOperationPages(
        listElasticsearchInstanceTypesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listElasticsearchVersionsPages: bindOperationPages(
        listElasticsearchVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPackagesForDomainPages: bindOperationPages(
        listPackagesForDomainOperationDefinition,
      ),
    };
  },
);
