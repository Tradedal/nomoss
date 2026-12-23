import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys } from "effect/Schema";
import { pick } from "effect/Struct";
import {
  AcceptInboundCrossClusterSearchConnectionRequest,
  AcceptInboundCrossClusterSearchConnectionResponseContent,
  AccessDeniedException,
  AddTagsRequest,
  AssociatePackageRequest,
  AssociatePackageResponseContent,
  AuthorizeVpcEndpointAccessRequest,
  AuthorizeVpcEndpointAccessResponseContent,
  BaseException,
  CancelDomainConfigChangeRequest,
  CancelDomainConfigChangeResponseContent,
  CancelElasticsearchServiceSoftwareUpdateRequest,
  CancelElasticsearchServiceSoftwareUpdateResponseContent,
  ConflictException,
  CreateElasticsearchDomainRequest,
  CreateElasticsearchDomainResponseContent,
  CreateOutboundCrossClusterSearchConnectionRequest,
  CreateOutboundCrossClusterSearchConnectionResponseContent,
  CreatePackageRequest,
  CreatePackageResponseContent,
  CreateVpcEndpointRequest,
  CreateVpcEndpointResponseContent,
  DeleteElasticsearchDomainRequest,
  DeleteElasticsearchDomainResponseContent,
  DeleteInboundCrossClusterSearchConnectionRequest,
  DeleteInboundCrossClusterSearchConnectionResponseContent,
  DeleteOutboundCrossClusterSearchConnectionRequest,
  DeleteOutboundCrossClusterSearchConnectionResponseContent,
  DeletePackageRequest,
  DeletePackageResponseContent,
  DeleteVpcEndpointRequest,
  DeleteVpcEndpointResponseContent,
  DescribeDomainAutoTunesRequest,
  DescribeDomainAutoTunesResponseContent,
  DescribeDomainChangeProgressRequest,
  DescribeDomainChangeProgressResponseContent,
  DescribeElasticsearchDomainConfigRequest,
  DescribeElasticsearchDomainConfigResponseContent,
  DescribeElasticsearchDomainRequest,
  DescribeElasticsearchDomainResponseContent,
  DescribeElasticsearchDomainsRequest,
  DescribeElasticsearchDomainsResponseContent,
  DescribeElasticsearchInstanceTypeLimitsRequest,
  DescribeElasticsearchInstanceTypeLimitsResponseContent,
  DescribeInboundCrossClusterSearchConnectionsRequest,
  DescribeInboundCrossClusterSearchConnectionsResponseContent,
  DescribeOutboundCrossClusterSearchConnectionsRequest,
  DescribeOutboundCrossClusterSearchConnectionsResponseContent,
  DescribePackagesRequest,
  DescribePackagesResponseContent,
  DescribeReservedElasticsearchInstanceOfferingsRequest,
  DescribeReservedElasticsearchInstanceOfferingsResponseContent,
  DescribeReservedElasticsearchInstancesRequest,
  DescribeReservedElasticsearchInstancesResponseContent,
  DescribeVpcEndpointsRequest,
  DescribeVpcEndpointsResponseContent,
  DisabledOperationException,
  DissociatePackageRequest,
  DissociatePackageResponseContent,
  GetCompatibleElasticsearchVersionsRequest,
  GetCompatibleElasticsearchVersionsResponseContent,
  GetPackageVersionHistoryRequest,
  GetPackageVersionHistoryResponseContent,
  GetUpgradeHistoryRequest,
  GetUpgradeHistoryResponseContent,
  GetUpgradeStatusRequest,
  GetUpgradeStatusResponseContent,
  InternalException,
  InvalidPaginationTokenException,
  InvalidTypeException,
  LimitExceededException,
  ListDomainNamesRequest,
  ListDomainNamesResponseContent,
  ListDomainsForPackageRequest,
  ListDomainsForPackageResponseContent,
  ListElasticsearchInstanceTypesRequest,
  ListElasticsearchInstanceTypesResponseContent,
  ListElasticsearchVersionsRequest,
  ListElasticsearchVersionsResponseContent,
  ListPackagesForDomainRequest,
  ListPackagesForDomainResponseContent,
  ListTagsRequest,
  ListTagsResponseContent,
  ListVpcEndpointAccessRequest,
  ListVpcEndpointAccessResponseContent,
  ListVpcEndpointsForDomainRequest,
  ListVpcEndpointsForDomainResponseContent,
  ListVpcEndpointsRequest,
  ListVpcEndpointsResponseContent,
  PurchaseReservedElasticsearchInstanceOfferingRequest,
  PurchaseReservedElasticsearchInstanceOfferingResponseContent,
  RejectInboundCrossClusterSearchConnectionRequest,
  RejectInboundCrossClusterSearchConnectionResponseContent,
  RemoveTagsRequest,
  ResourceAlreadyExistsException,
  ResourceNotFoundException,
  RevokeVpcEndpointAccessRequest,
  StartElasticsearchServiceSoftwareUpdateRequest,
  StartElasticsearchServiceSoftwareUpdateResponseContent,
  Unit,
  UpdateCloneRequest,
  UpdateCloneResponseContent,
  UpdateElasticsearchDomainConfigRequest,
  UpdateElasticsearchDomainConfigResponseContent,
  UpdatePackageRequest,
  UpdatePackageResponseContent,
  UpdateVpcEndpointRequest,
  UpdateVpcEndpointResponseContent,
  UpgradeElasticsearchDomainRequest,
  UpgradeElasticsearchDomainResponseContent,
  ValidationException,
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
  schema: DisabledOperationException,
};

const elasticsearchServiceErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const elasticsearchServiceErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const elasticsearchServiceErrorBaseException = {
  name: "BaseException",
  retryable: null,
  schema: BaseException,
};

const elasticsearchServiceErrorInternalException = {
  name: "InternalException",
  retryable: null,
  schema: InternalException,
};

const elasticsearchServiceErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const elasticsearchServiceErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const elasticsearchServiceErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const elasticsearchServiceErrorInvalidTypeException = {
  name: "InvalidTypeException",
  retryable: null,
  schema: InvalidTypeException,
};

const elasticsearchServiceErrorResourceAlreadyExistsException = {
  name: "ResourceAlreadyExistsException",
  retryable: null,
  schema: ResourceAlreadyExistsException,
};

const elasticsearchServiceErrorInvalidPaginationTokenException = {
  name: "InvalidPaginationTokenException",
  retryable: null,
  schema: InvalidPaginationTokenException,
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
      params: AcceptInboundCrossClusterSearchConnectionRequest.mapFields(
        pick(["CrossClusterSearchConnectionId"]),
      ),
    },
    input: AcceptInboundCrossClusterSearchConnectionRequest,
    output: AcceptInboundCrossClusterSearchConnectionResponseContent,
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
      payload: AddTagsRequest.mapFields(pick(["TagList", "ARN"])),
    },
    input: AddTagsRequest,
    output: Empty(200),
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
      params: AssociatePackageRequest.mapFields(
        pick(["DomainName", "PackageID"]),
      ),
    },
    input: AssociatePackageRequest,
    output: AssociatePackageResponseContent,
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
      params: AuthorizeVpcEndpointAccessRequest.mapFields(pick(["DomainName"])),
      payload: AuthorizeVpcEndpointAccessRequest.mapFields(pick(["Account"])),
    },
    input: AuthorizeVpcEndpointAccessRequest,
    output: AuthorizeVpcEndpointAccessResponseContent,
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
      params: CancelDomainConfigChangeRequest.mapFields(pick(["DomainName"])),
      payload: CancelDomainConfigChangeRequest.mapFields(pick(["DryRun"])),
    },
    input: CancelDomainConfigChangeRequest,
    output: CancelDomainConfigChangeResponseContent,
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
      payload: CancelElasticsearchServiceSoftwareUpdateRequest.mapFields(
        pick(["DomainName"]),
      ),
    },
    input: CancelElasticsearchServiceSoftwareUpdateRequest,
    output: CancelElasticsearchServiceSoftwareUpdateResponseContent,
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
      payload: CreateElasticsearchDomainRequest.mapFields(
        pick([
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
          "CatalogOptions",
          "AdvancedSecurityOptions",
          "EBSOptions",
          "TagList",
          "EncryptionAtRestOptions",
        ]),
      ),
    },
    input: CreateElasticsearchDomainRequest,
    output: CreateElasticsearchDomainResponseContent,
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
      payload: CreateOutboundCrossClusterSearchConnectionRequest.mapFields(
        pick(["ConnectionAlias", "SourceDomainInfo", "DestinationDomainInfo"]),
      ),
    },
    input: CreateOutboundCrossClusterSearchConnectionRequest,
    output: CreateOutboundCrossClusterSearchConnectionResponseContent,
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
      payload: CreatePackageRequest.mapFields(
        pick([
          "PackageName",
          "PackageType",
          "PackageSource",
          "PackageDescription",
        ]),
      ),
    },
    input: CreatePackageRequest,
    output: CreatePackageResponseContent,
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
      payload: CreateVpcEndpointRequest.mapFields(
        pick(["VpcOptions", "ClientToken", "DomainArn"]),
      ),
    },
    input: CreateVpcEndpointRequest,
    output: CreateVpcEndpointResponseContent,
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
      params: DeleteElasticsearchDomainRequest.mapFields(pick(["DomainName"])),
    },
    input: DeleteElasticsearchDomainRequest,
    output: DeleteElasticsearchDomainResponseContent,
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
    input: Unit,
    output: Empty(200),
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
      params: DeleteInboundCrossClusterSearchConnectionRequest.mapFields(
        pick(["CrossClusterSearchConnectionId"]),
      ),
    },
    input: DeleteInboundCrossClusterSearchConnectionRequest,
    output: DeleteInboundCrossClusterSearchConnectionResponseContent,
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
      params: DeleteOutboundCrossClusterSearchConnectionRequest.mapFields(
        pick(["CrossClusterSearchConnectionId"]),
      ),
    },
    input: DeleteOutboundCrossClusterSearchConnectionRequest,
    output: DeleteOutboundCrossClusterSearchConnectionResponseContent,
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
      params: DeletePackageRequest.mapFields(pick(["PackageID"])),
    },
    input: DeletePackageRequest,
    output: DeletePackageResponseContent,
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
      params: DeleteVpcEndpointRequest.mapFields(pick(["VpcEndpointId"])),
    },
    input: DeleteVpcEndpointRequest,
    output: DeleteVpcEndpointResponseContent,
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
      params: DescribeDomainAutoTunesRequest.mapFields(pick(["DomainName"])),
      query: DescribeDomainAutoTunesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: DescribeDomainAutoTunesRequest,
    output: DescribeDomainAutoTunesResponseContent,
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
      params: DescribeDomainChangeProgressRequest.mapFields(
        pick(["DomainName"]),
      ),
      query: DescribeDomainChangeProgressRequest.mapFields(
        pick(["ChangeId"]),
      ).pipe(
        encodeKeys({
          ChangeId: "changeid",
        }),
      ),
    },
    input: DescribeDomainChangeProgressRequest,
    output: DescribeDomainChangeProgressResponseContent,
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
      params: DescribeElasticsearchDomainRequest.mapFields(
        pick(["DomainName"]),
      ),
    },
    input: DescribeElasticsearchDomainRequest,
    output: DescribeElasticsearchDomainResponseContent,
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
      params: DescribeElasticsearchDomainConfigRequest.mapFields(
        pick(["DomainName"]),
      ),
    },
    input: DescribeElasticsearchDomainConfigRequest,
    output: DescribeElasticsearchDomainConfigResponseContent,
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
      payload: DescribeElasticsearchDomainsRequest.mapFields(
        pick(["DomainNames"]),
      ),
    },
    input: DescribeElasticsearchDomainsRequest,
    output: DescribeElasticsearchDomainsResponseContent,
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
      params: DescribeElasticsearchInstanceTypeLimitsRequest.mapFields(
        pick(["ElasticsearchVersion", "InstanceType"]),
      ),
      query: DescribeElasticsearchInstanceTypeLimitsRequest.mapFields(
        pick(["DomainName"]),
      ).pipe(
        encodeKeys({
          DomainName: "domainName",
        }),
      ),
    },
    input: DescribeElasticsearchInstanceTypeLimitsRequest,
    output: DescribeElasticsearchInstanceTypeLimitsResponseContent,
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
      payload: DescribeInboundCrossClusterSearchConnectionsRequest.mapFields(
        pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: DescribeInboundCrossClusterSearchConnectionsRequest,
    output: DescribeInboundCrossClusterSearchConnectionsResponseContent,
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
      payload: DescribeOutboundCrossClusterSearchConnectionsRequest.mapFields(
        pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: DescribeOutboundCrossClusterSearchConnectionsRequest,
    output: DescribeOutboundCrossClusterSearchConnectionsResponseContent,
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
      payload: DescribePackagesRequest.mapFields(
        pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: DescribePackagesRequest,
    output: DescribePackagesResponseContent,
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
      query: DescribeReservedElasticsearchInstanceOfferingsRequest.mapFields(
        pick([
          "NextToken",
          "MaxResults",
          "ReservedElasticsearchInstanceOfferingId",
        ]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ReservedElasticsearchInstanceOfferingId: "offeringId",
        }),
      ),
    },
    input: DescribeReservedElasticsearchInstanceOfferingsRequest,
    output: DescribeReservedElasticsearchInstanceOfferingsResponseContent,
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
      query: DescribeReservedElasticsearchInstancesRequest.mapFields(
        pick(["NextToken", "ReservedElasticsearchInstanceId", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          ReservedElasticsearchInstanceId: "reservationId",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: DescribeReservedElasticsearchInstancesRequest,
    output: DescribeReservedElasticsearchInstancesResponseContent,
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
      payload: DescribeVpcEndpointsRequest.mapFields(pick(["VpcEndpointIds"])),
    },
    input: DescribeVpcEndpointsRequest,
    output: DescribeVpcEndpointsResponseContent,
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
      params: DissociatePackageRequest.mapFields(
        pick(["DomainName", "PackageID"]),
      ),
    },
    input: DissociatePackageRequest,
    output: DissociatePackageResponseContent,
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
      query: GetCompatibleElasticsearchVersionsRequest.mapFields(
        pick(["DomainName"]),
      ).pipe(
        encodeKeys({
          DomainName: "domainName",
        }),
      ),
    },
    input: GetCompatibleElasticsearchVersionsRequest,
    output: GetCompatibleElasticsearchVersionsResponseContent,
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
      params: GetPackageVersionHistoryRequest.mapFields(pick(["PackageID"])),
      query: GetPackageVersionHistoryRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: GetPackageVersionHistoryRequest,
    output: GetPackageVersionHistoryResponseContent,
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
      params: GetUpgradeHistoryRequest.mapFields(pick(["DomainName"])),
      query: GetUpgradeHistoryRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: GetUpgradeHistoryRequest,
    output: GetUpgradeHistoryResponseContent,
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
      params: GetUpgradeStatusRequest.mapFields(pick(["DomainName"])),
    },
    input: GetUpgradeStatusRequest,
    output: GetUpgradeStatusResponseContent,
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
      query: ListDomainNamesRequest.mapFields(pick(["EngineType"])).pipe(
        encodeKeys({
          EngineType: "engineType",
        }),
      ),
    },
    input: ListDomainNamesRequest,
    output: ListDomainNamesResponseContent,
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
      params: ListDomainsForPackageRequest.mapFields(pick(["PackageID"])),
      query: ListDomainsForPackageRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListDomainsForPackageRequest,
    output: ListDomainsForPackageResponseContent,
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
      params: ListElasticsearchInstanceTypesRequest.mapFields(
        pick(["ElasticsearchVersion"]),
      ),
      query: ListElasticsearchInstanceTypesRequest.mapFields(
        pick(["NextToken", "DomainName", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          DomainName: "domainName",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListElasticsearchInstanceTypesRequest,
    output: ListElasticsearchInstanceTypesResponseContent,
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
      query: ListElasticsearchVersionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListElasticsearchVersionsRequest,
    output: ListElasticsearchVersionsResponseContent,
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
      params: ListPackagesForDomainRequest.mapFields(pick(["DomainName"])),
      query: ListPackagesForDomainRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListPackagesForDomainRequest,
    output: ListPackagesForDomainResponseContent,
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
      query: ListTagsRequest.mapFields(pick(["ARN"])).pipe(
        encodeKeys({
          ARN: "arn",
        }),
      ),
    },
    input: ListTagsRequest,
    output: ListTagsResponseContent,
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
      params: ListVpcEndpointAccessRequest.mapFields(pick(["DomainName"])),
      query: ListVpcEndpointAccessRequest.mapFields(pick(["NextToken"])).pipe(
        encodeKeys({
          NextToken: "nextToken",
        }),
      ),
    },
    input: ListVpcEndpointAccessRequest,
    output: ListVpcEndpointAccessResponseContent,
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
      query: ListVpcEndpointsRequest.mapFields(pick(["NextToken"])).pipe(
        encodeKeys({
          NextToken: "nextToken",
        }),
      ),
    },
    input: ListVpcEndpointsRequest,
    output: ListVpcEndpointsResponseContent,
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
      params: ListVpcEndpointsForDomainRequest.mapFields(pick(["DomainName"])),
      query: ListVpcEndpointsForDomainRequest.mapFields(
        pick(["NextToken"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
        }),
      ),
    },
    input: ListVpcEndpointsForDomainRequest,
    output: ListVpcEndpointsForDomainResponseContent,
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
      payload: PurchaseReservedElasticsearchInstanceOfferingRequest.mapFields(
        pick([
          "InstanceCount",
          "ReservedElasticsearchInstanceOfferingId",
          "ReservationName",
        ]),
      ),
    },
    input: PurchaseReservedElasticsearchInstanceOfferingRequest,
    output: PurchaseReservedElasticsearchInstanceOfferingResponseContent,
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
      params: RejectInboundCrossClusterSearchConnectionRequest.mapFields(
        pick(["CrossClusterSearchConnectionId"]),
      ),
    },
    input: RejectInboundCrossClusterSearchConnectionRequest,
    output: RejectInboundCrossClusterSearchConnectionResponseContent,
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
      payload: RemoveTagsRequest.mapFields(pick(["ARN", "TagKeys"])),
    },
    input: RemoveTagsRequest,
    output: Empty(200),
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
      params: RevokeVpcEndpointAccessRequest.mapFields(pick(["DomainName"])),
      payload: RevokeVpcEndpointAccessRequest.mapFields(pick(["Account"])),
    },
    input: RevokeVpcEndpointAccessRequest,
    output: Empty(200),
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
      payload: StartElasticsearchServiceSoftwareUpdateRequest.mapFields(
        pick(["DomainName"]),
      ),
    },
    input: StartElasticsearchServiceSoftwareUpdateRequest,
    output: StartElasticsearchServiceSoftwareUpdateResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorInternalException,
      elasticsearchServiceErrorResourceNotFoundException,
      elasticsearchServiceErrorValidationException,
    ],
  }) as const;

const updateCloneOperation = () =>
  ({
    name: "UpdateClone",
    method: "POST",
    path: "/2015-01-01/es/domain/:DomainName/clone",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateCloneRequest.mapFields(pick(["DomainName"])),
      payload: UpdateCloneRequest.mapFields(
        pick(["TrafficSplitOptions", "RetentionOptions", "CutoverOptions"]),
      ),
    },
    input: UpdateCloneRequest,
    output: UpdateCloneResponseContent,
    errors: [
      elasticsearchServiceErrorBaseException,
      elasticsearchServiceErrorDisabledOperationException,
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
      params: UpdateElasticsearchDomainConfigRequest.mapFields(
        pick(["DomainName"]),
      ),
      payload: UpdateElasticsearchDomainConfigRequest.mapFields(
        pick([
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
          "CatalogOptions",
          "AdvancedSecurityOptions",
          "EBSOptions",
          "EncryptionAtRestOptions",
        ]),
      ),
    },
    input: UpdateElasticsearchDomainConfigRequest,
    output: UpdateElasticsearchDomainConfigResponseContent,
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
      payload: UpdatePackageRequest.mapFields(
        pick([
          "CommitMessage",
          "PackageSource",
          "PackageID",
          "PackageDescription",
        ]),
      ),
    },
    input: UpdatePackageRequest,
    output: UpdatePackageResponseContent,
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
      payload: UpdateVpcEndpointRequest.mapFields(
        pick(["VpcOptions", "VpcEndpointId"]),
      ),
    },
    input: UpdateVpcEndpointRequest,
    output: UpdateVpcEndpointResponseContent,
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
      payload: UpgradeElasticsearchDomainRequest.mapFields(
        pick([
          "TargetVersion",
          "PerformCheckOnly",
          "DomainName",
          "DeploymentStrategyOptions",
        ]),
      ),
    },
    input: UpgradeElasticsearchDomainRequest,
    output: UpgradeElasticsearchDomainResponseContent,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      acceptInboundCrossClusterSearchConnectionOperation(),
    ),
  );

/** Attaches tags to an existing Elasticsearch domain. Tags are a set of case-sensitive key value pairs. An Elasticsearch domain may have up to 10 tags. See Tagging Amazon Elasticsearch Service Domains for more information. Success means AWS accepted the request. */
export const makeAddTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(addTagsOperation()),
  );

/** Associates a package with an Amazon ES domain. */
export const makeAssociatePackage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(associatePackageOperation()),
  );

/** Provides access to an Amazon OpenSearch Service domain through the use of an interface VPC endpoint. */
export const makeAuthorizeVpcEndpointAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      authorizeVpcEndpointAccessOperation(),
    ),
  );

/** Cancels a pending configuration change on an Amazon OpenSearch Service domain. */
export const makeCancelDomainConfigChange = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      cancelDomainConfigChangeOperation(),
    ),
  );

/** Cancels a scheduled service software update for an Amazon ES domain. You can only perform this operation before the AutomatedUpdateDate and when the UpdateStatus is in the PENDING_UPDATE state. */
export const makeCancelElasticsearchServiceSoftwareUpdate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      cancelElasticsearchServiceSoftwareUpdateOperation(),
    ),
  );

/** Creates a new Elasticsearch domain. For more information, see Creating Elasticsearch Domains in the Amazon Elasticsearch Service Developer Guide. */
export const makeCreateElasticsearchDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      createElasticsearchDomainOperation(),
    ),
  );

/** Creates a new cross-cluster search connection from a source domain to a destination domain. */
export const makeCreateOutboundCrossClusterSearchConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      createOutboundCrossClusterSearchConnectionOperation(),
    ),
  );

/** Create a package for use with Amazon ES domains. */
export const makeCreatePackage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(createPackageOperation()),
  );

/** Creates an Amazon OpenSearch Service-managed VPC endpoint. */
export const makeCreateVpcEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      createVpcEndpointOperation(),
    ),
  );

/** Permanently deletes the specified Elasticsearch domain and all of its data. Once a domain is deleted, it cannot be recovered. */
export const makeDeleteElasticsearchDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      deleteElasticsearchDomainOperation(),
    ),
  );

/** Deletes the service-linked role that Elasticsearch Service uses to manage and maintain VPC domains. Role deletion will fail if any existing VPC domains use the role. You must delete any such Elasticsearch domains before deleting the role. See Deleting Elasticsearch Service Role in VPC Endpoints for Amazon Elasticsearch Service Domains. Success means AWS accepted the request. */
export const makeDeleteElasticsearchServiceRole = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      deleteElasticsearchServiceRoleOperation(),
    ),
  );

/** Allows the destination domain owner to delete an existing inbound cross-cluster search connection. */
export const makeDeleteInboundCrossClusterSearchConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      deleteInboundCrossClusterSearchConnectionOperation(),
    ),
  );

/** Allows the source domain owner to delete an existing outbound cross-cluster search connection. */
export const makeDeleteOutboundCrossClusterSearchConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      deleteOutboundCrossClusterSearchConnectionOperation(),
    ),
  );

/** Delete the package. */
export const makeDeletePackage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(deletePackageOperation()),
  );

/** Deletes an Amazon OpenSearch Service-managed interface VPC endpoint. */
export const makeDeleteVpcEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      deleteVpcEndpointOperation(),
    ),
  );

/** Provides scheduled Auto-Tune action details for the Elasticsearch domain, such as Auto-Tune action type, description, severity, and scheduled date. This call returns one page. Use describeDomainAutoTunesPages to read subsequent pages. */
export const makeDescribeDomainAutoTunes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      describeDomainAutoTunesOperation(),
    ),
  );

/** Returns information about the current blue/green deployment happening on a domain, including a change ID, status, and progress stages. */
export const makeDescribeDomainChangeProgress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      describeDomainChangeProgressOperation(),
    ),
  );

/** Returns domain configuration information about the specified Elasticsearch domain, including the domain ID, domain endpoint, and domain ARN. */
export const makeDescribeElasticsearchDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      describeElasticsearchDomainOperation(),
    ),
  );

/** Provides cluster configuration information about the specified Elasticsearch domain, such as the state, creation date, update version, and update date for cluster options. */
export const makeDescribeElasticsearchDomainConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      describeElasticsearchDomainConfigOperation(),
    ),
  );

/** Returns domain configuration information about the specified Elasticsearch domains, including the domain ID, domain endpoint, and domain ARN. */
export const makeDescribeElasticsearchDomains = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      describeElasticsearchDomainsOperation(),
    ),
  );

/** Describe Elasticsearch Limits for a given InstanceType and ElasticsearchVersion. When modifying existing Domain, specify the DomainName to know what Limits are supported for modifying. */
export const makeDescribeElasticsearchInstanceTypeLimits = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      describeElasticsearchInstanceTypeLimitsOperation(),
    ),
  );

/** Lists all the inbound cross-cluster search connections for a destination domain. This call returns one page. Use describeInboundCrossClusterSearchConnectionsPages to read subsequent pages. */
export const makeDescribeInboundCrossClusterSearchConnections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      describeInboundCrossClusterSearchConnectionsOperation(),
    ),
  );

/** Lists all the outbound cross-cluster search connections for a source domain. This call returns one page. Use describeOutboundCrossClusterSearchConnectionsPages to read subsequent pages. */
export const makeDescribeOutboundCrossClusterSearchConnections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      describeOutboundCrossClusterSearchConnectionsOperation(),
    ),
  );

/** Describes all packages available to Amazon ES. Includes options for filtering, limiting the number of results, and pagination. This call returns one page. Use describePackagesPages to read subsequent pages. */
export const makeDescribePackages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(describePackagesOperation()),
  );

/** Lists available reserved Elasticsearch instance offerings. This call returns one page. Use describeReservedElasticsearchInstanceOfferingsPages to read subsequent pages. */
export const makeDescribeReservedElasticsearchInstanceOfferings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      describeReservedElasticsearchInstanceOfferingsOperation(),
    ),
  );

/** Returns information about reserved Elasticsearch instances for this account. This call returns one page. Use describeReservedElasticsearchInstancesPages to read subsequent pages. */
export const makeDescribeReservedElasticsearchInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      describeReservedElasticsearchInstancesOperation(),
    ),
  );

/** Describes one or more Amazon OpenSearch Service-managed VPC endpoints. */
export const makeDescribeVpcEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      describeVpcEndpointsOperation(),
    ),
  );

/** Dissociates a package from the Amazon ES domain. */
export const makeDissociatePackage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      dissociatePackageOperation(),
    ),
  );

/** Returns a list of upgrade compatible Elastisearch versions. You can optionally pass a DomainName to get all upgrade compatible Elasticsearch versions for that specific domain. */
export const makeGetCompatibleElasticsearchVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      getCompatibleElasticsearchVersionsOperation(),
    ),
  );

/** Returns a list of versions of the package, along with their creation time and commit message. This call returns one page. Use getPackageVersionHistoryPages to read subsequent pages. */
export const makeGetPackageVersionHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      getPackageVersionHistoryOperation(),
    ),
  );

/** Retrieves the complete history of the last 10 upgrades that were performed on the domain. This call returns one page. Use getUpgradeHistoryPages to read subsequent pages. */
export const makeGetUpgradeHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      getUpgradeHistoryOperation(),
    ),
  );

/** Retrieves the latest status of the last upgrade or upgrade eligibility check that was performed on the domain. */
export const makeGetUpgradeStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(getUpgradeStatusOperation()),
  );

/** Returns the name of all Elasticsearch domains owned by the current user's account. */
export const makeListDomainNames = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(listDomainNamesOperation()),
  );

/** Lists all Amazon ES domains associated with the package. This call returns one page. Use listDomainsForPackagePages to read subsequent pages. */
export const makeListDomainsForPackage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      listDomainsForPackageOperation(),
    ),
  );

/** List all Elasticsearch instance types that are supported for given ElasticsearchVersion This call returns one page. Use listElasticsearchInstanceTypesPages to read subsequent pages. */
export const makeListElasticsearchInstanceTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      listElasticsearchInstanceTypesOperation(),
    ),
  );

/** List all supported Elasticsearch versions This call returns one page. Use listElasticsearchVersionsPages to read subsequent pages. */
export const makeListElasticsearchVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      listElasticsearchVersionsOperation(),
    ),
  );

/** Lists all packages associated with the Amazon ES domain. This call returns one page. Use listPackagesForDomainPages to read subsequent pages. */
export const makeListPackagesForDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      listPackagesForDomainOperation(),
    ),
  );

/** Returns all tags for the given Elasticsearch domain. */
export const makeListTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(listTagsOperation()),
  );

/** Retrieves information about each principal that is allowed to access a given Amazon OpenSearch Service domain through the use of an interface VPC endpoint. */
export const makeListVpcEndpointAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      listVpcEndpointAccessOperation(),
    ),
  );

/** Retrieves all Amazon OpenSearch Service-managed VPC endpoints in the current account and Region. */
export const makeListVpcEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(listVpcEndpointsOperation()),
  );

/** Retrieves all Amazon OpenSearch Service-managed VPC endpoints associated with a particular domain. */
export const makeListVpcEndpointsForDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      listVpcEndpointsForDomainOperation(),
    ),
  );

/** Allows you to purchase reserved Elasticsearch instances. */
export const makePurchaseReservedElasticsearchInstanceOffering = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      purchaseReservedElasticsearchInstanceOfferingOperation(),
    ),
  );

/** Allows the destination domain owner to reject an inbound cross-cluster search connection request. */
export const makeRejectInboundCrossClusterSearchConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      rejectInboundCrossClusterSearchConnectionOperation(),
    ),
  );

/** Removes the specified set of tags from the specified Elasticsearch domain. Success means AWS accepted the request. */
export const makeRemoveTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(removeTagsOperation()),
  );

/** Revokes access to an Amazon OpenSearch Service domain that was provided through an interface VPC endpoint. Success means AWS accepted the request. */
export const makeRevokeVpcEndpointAccess = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      revokeVpcEndpointAccessOperation(),
    ),
  );

/** Schedules a service software update for an Amazon ES domain. */
export const makeStartElasticsearchServiceSoftwareUpdate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      startElasticsearchServiceSoftwareUpdateOperation(),
    ),
  );

/** Manages a cloned blue/green upgrade that is in progress on a domain. Use it to shift a percentage of search traffic to the cloned cluster, to cut over to the cloned cluster or back to the primary cluster, or to change the retention period. Specify exactly one of TrafficSplitOptions, CutoverOptions, or RetentionOptions in each request. */
export const makeUpdateClone = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(updateCloneOperation()),
  );

/** Modifies the cluster configuration of the specified Elasticsearch domain, setting as setting the instance type and the number of instances. */
export const makeUpdateElasticsearchDomainConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      updateElasticsearchDomainConfigOperation(),
    ),
  );

/** Updates a package for use with Amazon ES domains. */
export const makeUpdatePackage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(updatePackageOperation()),
  );

/** Modifies an Amazon OpenSearch Service-managed interface VPC endpoint. */
export const makeUpdateVpcEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      updateVpcEndpointOperation(),
    ),
  );

/** Allows you to either upgrade your domain or perform an Upgrade eligibility check to a compatible Elasticsearch version. */
export const makeUpgradeElasticsearchDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticsearchServiceService)(
      upgradeElasticsearchDomainOperation(),
    ),
  );

/** The makeElasticsearchServiceClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeElasticsearchServiceClient = /* @__PURE__ */ map(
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
      /** Manages a cloned blue/green upgrade that is in progress on a domain. Use it to shift a percentage of search traffic to the cloned cluster, to cut over to the cloned cluster or back to the primary cluster, or to change the retention period. Specify exactly one of TrafficSplitOptions, CutoverOptions, or RetentionOptions in each request. */
      updateClone: bindOperation(updateCloneOperation()),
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
