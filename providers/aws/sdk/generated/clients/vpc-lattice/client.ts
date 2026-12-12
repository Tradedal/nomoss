import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  BatchUpdateRuleRequest as Schemas_BatchUpdateRuleRequest,
  BatchUpdateRuleResponseContent as Schemas_BatchUpdateRuleResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateAccessLogSubscriptionRequest as Schemas_CreateAccessLogSubscriptionRequest,
  CreateAccessLogSubscriptionResponseContent as Schemas_CreateAccessLogSubscriptionResponseContent,
  CreateListenerRequest as Schemas_CreateListenerRequest,
  CreateListenerResponseContent as Schemas_CreateListenerResponseContent,
  CreateResourceConfigurationRequest as Schemas_CreateResourceConfigurationRequest,
  CreateResourceConfigurationResponseContent as Schemas_CreateResourceConfigurationResponseContent,
  CreateResourceGatewayRequest as Schemas_CreateResourceGatewayRequest,
  CreateResourceGatewayResponseContent as Schemas_CreateResourceGatewayResponseContent,
  CreateRuleRequest as Schemas_CreateRuleRequest,
  CreateRuleResponseContent as Schemas_CreateRuleResponseContent,
  CreateServiceNetworkRequest as Schemas_CreateServiceNetworkRequest,
  CreateServiceNetworkResourceAssociationRequest as Schemas_CreateServiceNetworkResourceAssociationRequest,
  CreateServiceNetworkResourceAssociationResponseContent as Schemas_CreateServiceNetworkResourceAssociationResponseContent,
  CreateServiceNetworkResponseContent as Schemas_CreateServiceNetworkResponseContent,
  CreateServiceNetworkServiceAssociationRequest as Schemas_CreateServiceNetworkServiceAssociationRequest,
  CreateServiceNetworkServiceAssociationResponseContent as Schemas_CreateServiceNetworkServiceAssociationResponseContent,
  CreateServiceNetworkVpcAssociationRequest as Schemas_CreateServiceNetworkVpcAssociationRequest,
  CreateServiceNetworkVpcAssociationResponseContent as Schemas_CreateServiceNetworkVpcAssociationResponseContent,
  CreateServiceRequest as Schemas_CreateServiceRequest,
  CreateServiceResponseContent as Schemas_CreateServiceResponseContent,
  CreateTargetGroupRequest as Schemas_CreateTargetGroupRequest,
  CreateTargetGroupResponseContent as Schemas_CreateTargetGroupResponseContent,
  DeleteAccessLogSubscriptionRequest as Schemas_DeleteAccessLogSubscriptionRequest,
  DeleteAuthPolicyRequest as Schemas_DeleteAuthPolicyRequest,
  DeleteDomainVerificationRequest as Schemas_DeleteDomainVerificationRequest,
  DeleteListenerRequest as Schemas_DeleteListenerRequest,
  DeleteResourceConfigurationRequest as Schemas_DeleteResourceConfigurationRequest,
  DeleteResourceEndpointAssociationRequest as Schemas_DeleteResourceEndpointAssociationRequest,
  DeleteResourceEndpointAssociationResponseContent as Schemas_DeleteResourceEndpointAssociationResponseContent,
  DeleteResourceGatewayRequest as Schemas_DeleteResourceGatewayRequest,
  DeleteResourceGatewayResponseContent as Schemas_DeleteResourceGatewayResponseContent,
  DeleteResourcePolicyRequest as Schemas_DeleteResourcePolicyRequest,
  DeleteRuleRequest as Schemas_DeleteRuleRequest,
  DeleteServiceNetworkRequest as Schemas_DeleteServiceNetworkRequest,
  DeleteServiceNetworkResourceAssociationRequest as Schemas_DeleteServiceNetworkResourceAssociationRequest,
  DeleteServiceNetworkResourceAssociationResponseContent as Schemas_DeleteServiceNetworkResourceAssociationResponseContent,
  DeleteServiceNetworkServiceAssociationRequest as Schemas_DeleteServiceNetworkServiceAssociationRequest,
  DeleteServiceNetworkServiceAssociationResponseContent as Schemas_DeleteServiceNetworkServiceAssociationResponseContent,
  DeleteServiceNetworkVpcAssociationRequest as Schemas_DeleteServiceNetworkVpcAssociationRequest,
  DeleteServiceNetworkVpcAssociationResponseContent as Schemas_DeleteServiceNetworkVpcAssociationResponseContent,
  DeleteServiceRequest as Schemas_DeleteServiceRequest,
  DeleteServiceResponseContent as Schemas_DeleteServiceResponseContent,
  DeleteTargetGroupRequest as Schemas_DeleteTargetGroupRequest,
  DeleteTargetGroupResponseContent as Schemas_DeleteTargetGroupResponseContent,
  DeregisterTargetsRequest as Schemas_DeregisterTargetsRequest,
  DeregisterTargetsResponseContent as Schemas_DeregisterTargetsResponseContent,
  GetAccessLogSubscriptionRequest as Schemas_GetAccessLogSubscriptionRequest,
  GetAccessLogSubscriptionResponseContent as Schemas_GetAccessLogSubscriptionResponseContent,
  GetAuthPolicyRequest as Schemas_GetAuthPolicyRequest,
  GetAuthPolicyResponseContent as Schemas_GetAuthPolicyResponseContent,
  GetDomainVerificationRequest as Schemas_GetDomainVerificationRequest,
  GetDomainVerificationResponseContent as Schemas_GetDomainVerificationResponseContent,
  GetListenerRequest as Schemas_GetListenerRequest,
  GetListenerResponseContent as Schemas_GetListenerResponseContent,
  GetResourceConfigurationRequest as Schemas_GetResourceConfigurationRequest,
  GetResourceConfigurationResponseContent as Schemas_GetResourceConfigurationResponseContent,
  GetResourceGatewayRequest as Schemas_GetResourceGatewayRequest,
  GetResourceGatewayResponseContent as Schemas_GetResourceGatewayResponseContent,
  GetResourcePolicyRequest as Schemas_GetResourcePolicyRequest,
  GetResourcePolicyResponseContent as Schemas_GetResourcePolicyResponseContent,
  GetRuleRequest as Schemas_GetRuleRequest,
  GetRuleResponseContent as Schemas_GetRuleResponseContent,
  GetServiceNetworkRequest as Schemas_GetServiceNetworkRequest,
  GetServiceNetworkResourceAssociationRequest as Schemas_GetServiceNetworkResourceAssociationRequest,
  GetServiceNetworkResourceAssociationResponseContent as Schemas_GetServiceNetworkResourceAssociationResponseContent,
  GetServiceNetworkResponseContent as Schemas_GetServiceNetworkResponseContent,
  GetServiceNetworkServiceAssociationRequest as Schemas_GetServiceNetworkServiceAssociationRequest,
  GetServiceNetworkServiceAssociationResponseContent as Schemas_GetServiceNetworkServiceAssociationResponseContent,
  GetServiceNetworkVpcAssociationRequest as Schemas_GetServiceNetworkVpcAssociationRequest,
  GetServiceNetworkVpcAssociationResponseContent as Schemas_GetServiceNetworkVpcAssociationResponseContent,
  GetServiceRequest as Schemas_GetServiceRequest,
  GetServiceResponseContent as Schemas_GetServiceResponseContent,
  GetTargetGroupRequest as Schemas_GetTargetGroupRequest,
  GetTargetGroupResponseContent as Schemas_GetTargetGroupResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAccessLogSubscriptionsRequest as Schemas_ListAccessLogSubscriptionsRequest,
  ListAccessLogSubscriptionsResponseContent as Schemas_ListAccessLogSubscriptionsResponseContent,
  ListDomainVerificationsRequest as Schemas_ListDomainVerificationsRequest,
  ListDomainVerificationsResponseContent as Schemas_ListDomainVerificationsResponseContent,
  ListListenersRequest as Schemas_ListListenersRequest,
  ListListenersResponseContent as Schemas_ListListenersResponseContent,
  ListResourceConfigurationsRequest as Schemas_ListResourceConfigurationsRequest,
  ListResourceConfigurationsResponseContent as Schemas_ListResourceConfigurationsResponseContent,
  ListResourceEndpointAssociationsRequest as Schemas_ListResourceEndpointAssociationsRequest,
  ListResourceEndpointAssociationsResponseContent as Schemas_ListResourceEndpointAssociationsResponseContent,
  ListResourceGatewaysRequest as Schemas_ListResourceGatewaysRequest,
  ListResourceGatewaysResponseContent as Schemas_ListResourceGatewaysResponseContent,
  ListRulesRequest as Schemas_ListRulesRequest,
  ListRulesResponseContent as Schemas_ListRulesResponseContent,
  ListServiceNetworkResourceAssociationsRequest as Schemas_ListServiceNetworkResourceAssociationsRequest,
  ListServiceNetworkResourceAssociationsResponseContent as Schemas_ListServiceNetworkResourceAssociationsResponseContent,
  ListServiceNetworkServiceAssociationsRequest as Schemas_ListServiceNetworkServiceAssociationsRequest,
  ListServiceNetworkServiceAssociationsResponseContent as Schemas_ListServiceNetworkServiceAssociationsResponseContent,
  ListServiceNetworksRequest as Schemas_ListServiceNetworksRequest,
  ListServiceNetworksResponseContent as Schemas_ListServiceNetworksResponseContent,
  ListServiceNetworkVpcAssociationsRequest as Schemas_ListServiceNetworkVpcAssociationsRequest,
  ListServiceNetworkVpcAssociationsResponseContent as Schemas_ListServiceNetworkVpcAssociationsResponseContent,
  ListServiceNetworkVpcEndpointAssociationsRequest as Schemas_ListServiceNetworkVpcEndpointAssociationsRequest,
  ListServiceNetworkVpcEndpointAssociationsResponseContent as Schemas_ListServiceNetworkVpcEndpointAssociationsResponseContent,
  ListServicesRequest as Schemas_ListServicesRequest,
  ListServicesResponseContent as Schemas_ListServicesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTargetGroupsRequest as Schemas_ListTargetGroupsRequest,
  ListTargetGroupsResponseContent as Schemas_ListTargetGroupsResponseContent,
  ListTargetsRequest as Schemas_ListTargetsRequest,
  ListTargetsResponseContent as Schemas_ListTargetsResponseContent,
  PutAuthPolicyRequest as Schemas_PutAuthPolicyRequest,
  PutAuthPolicyResponseContent as Schemas_PutAuthPolicyResponseContent,
  PutResourcePolicyRequest as Schemas_PutResourcePolicyRequest,
  RegisterTargetsRequest as Schemas_RegisterTargetsRequest,
  RegisterTargetsResponseContent as Schemas_RegisterTargetsResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartDomainVerificationRequest as Schemas_StartDomainVerificationRequest,
  StartDomainVerificationResponseContent as Schemas_StartDomainVerificationResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAccessLogSubscriptionRequest as Schemas_UpdateAccessLogSubscriptionRequest,
  UpdateAccessLogSubscriptionResponseContent as Schemas_UpdateAccessLogSubscriptionResponseContent,
  UpdateListenerRequest as Schemas_UpdateListenerRequest,
  UpdateListenerResponseContent as Schemas_UpdateListenerResponseContent,
  UpdateResourceConfigurationRequest as Schemas_UpdateResourceConfigurationRequest,
  UpdateResourceConfigurationResponseContent as Schemas_UpdateResourceConfigurationResponseContent,
  UpdateResourceGatewayRequest as Schemas_UpdateResourceGatewayRequest,
  UpdateResourceGatewayResponseContent as Schemas_UpdateResourceGatewayResponseContent,
  UpdateRuleRequest as Schemas_UpdateRuleRequest,
  UpdateRuleResponseContent as Schemas_UpdateRuleResponseContent,
  UpdateServiceNetworkRequest as Schemas_UpdateServiceNetworkRequest,
  UpdateServiceNetworkResponseContent as Schemas_UpdateServiceNetworkResponseContent,
  UpdateServiceNetworkVpcAssociationRequest as Schemas_UpdateServiceNetworkVpcAssociationRequest,
  UpdateServiceNetworkVpcAssociationResponseContent as Schemas_UpdateServiceNetworkVpcAssociationResponseContent,
  UpdateServiceRequest as Schemas_UpdateServiceRequest,
  UpdateServiceResponseContent as Schemas_UpdateServiceResponseContent,
  UpdateTargetGroupRequest as Schemas_UpdateTargetGroupRequest,
  UpdateTargetGroupResponseContent as Schemas_UpdateTargetGroupResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const vpcLatticeService: AwsServiceDefinition = {
  service: "com.amazonaws.vpclattice#MercuryControlPlane",
  version: "2022-11-30",
  protocol: "restJson1",
  signingName: "vpc-lattice",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://vpc-lattice.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://vpc-lattice.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://vpc-lattice.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://vpc-lattice.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://vpc-lattice.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://vpc-lattice.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://vpc-lattice-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://vpc-lattice-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://vpc-lattice-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://vpc-lattice-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://vpc-lattice-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://vpc-lattice-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://vpc-lattice.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://vpc-lattice.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://vpc-lattice.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://vpc-lattice.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://vpc-lattice.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://vpc-lattice.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://vpc-lattice-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://vpc-lattice-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://vpc-lattice-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://vpc-lattice-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://vpc-lattice-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://vpc-lattice-fips.{region}.api.amazonwebservices.eu",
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

const vpcLatticeErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const vpcLatticeErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const vpcLatticeErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const vpcLatticeErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const vpcLatticeErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const vpcLatticeErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const vpcLatticeErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const batchUpdateRuleOperation = () =>
  ({
    name: "BatchUpdateRule",
    method: "PATCH",
    path: "/services/:serviceIdentifier/listeners/:listenerIdentifier/rules",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchUpdateRuleRequest.mapFields(
        FxStruct_pick(["listenerIdentifier", "serviceIdentifier"]),
      ),
      payload: Schemas_BatchUpdateRuleRequest.mapFields(
        FxStruct_pick(["rules"]),
      ),
    },
    input: Schemas_BatchUpdateRuleRequest,
    output: Schemas_BatchUpdateRuleResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const createAccessLogSubscriptionOperation = () =>
  ({
    name: "CreateAccessLogSubscription",
    method: "POST",
    path: "/accesslogsubscriptions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateAccessLogSubscriptionRequest.mapFields(
        FxStruct_pick([
          "resourceIdentifier",
          "destinationArn",
          "clientToken",
          "serviceNetworkLogType",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAccessLogSubscriptionRequest,
    output: Schemas_CreateAccessLogSubscriptionResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const createListenerOperation = () =>
  ({
    name: "CreateListener",
    method: "POST",
    path: "/services/:serviceIdentifier/listeners",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateListenerRequest.mapFields(
        FxStruct_pick(["serviceIdentifier"]),
      ),
      payload: Schemas_CreateListenerRequest.mapFields(
        FxStruct_pick([
          "protocol",
          "defaultAction",
          "port",
          "clientToken",
          "name",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateListenerRequest,
    output: Schemas_CreateListenerResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorServiceQuotaExceededException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const createResourceConfigurationOperation = () =>
  ({
    name: "CreateResourceConfiguration",
    method: "POST",
    path: "/resourceconfigurations",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateResourceConfigurationRequest.mapFields(
        FxStruct_pick([
          "customDomainName",
          "domainVerificationIdentifier",
          "resourceConfigurationGroupIdentifier",
          "groupDomain",
          "clientToken",
          "portRanges",
          "type",
          "tags",
          "resourceConfigurationDefinition",
          "allowAssociationToShareableServiceNetwork",
          "protocol",
          "resourceGatewayIdentifier",
          "name",
        ]),
      ),
    },
    input: Schemas_CreateResourceConfigurationRequest,
    output: Schemas_CreateResourceConfigurationResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorServiceQuotaExceededException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const createResourceGatewayOperation = () =>
  ({
    name: "CreateResourceGateway",
    method: "POST",
    path: "/resourcegateways",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateResourceGatewayRequest.mapFields(
        FxStruct_pick([
          "resourceConfigDnsResolution",
          "clientToken",
          "securityGroupIds",
          "ipv4AddressesPerEni",
          "name",
          "vpcIdentifier",
          "subnetIds",
          "ipAddressType",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateResourceGatewayRequest,
    output: Schemas_CreateResourceGatewayResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorServiceQuotaExceededException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const createRuleOperation = () =>
  ({
    name: "CreateRule",
    method: "POST",
    path: "/services/:serviceIdentifier/listeners/:listenerIdentifier/rules",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateRuleRequest.mapFields(
        FxStruct_pick(["listenerIdentifier", "serviceIdentifier"]),
      ),
      payload: Schemas_CreateRuleRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "name",
          "match",
          "action",
          "priority",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateRuleRequest,
    output: Schemas_CreateRuleResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorServiceQuotaExceededException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const createServiceOperation = () =>
  ({
    name: "CreateService",
    method: "POST",
    path: "/services",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateServiceRequest.mapFields(
        FxStruct_pick([
          "customDomainName",
          "certificateArn",
          "clientToken",
          "name",
          "idleTimeoutSeconds",
          "authType",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateServiceRequest,
    output: Schemas_CreateServiceResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorServiceQuotaExceededException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const createServiceNetworkOperation = () =>
  ({
    name: "CreateServiceNetwork",
    method: "POST",
    path: "/servicenetworks",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateServiceNetworkRequest.mapFields(
        FxStruct_pick([
          "sharingConfig",
          "clientToken",
          "name",
          "authType",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateServiceNetworkRequest,
    output: Schemas_CreateServiceNetworkResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorServiceQuotaExceededException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const createServiceNetworkResourceAssociationOperation = () =>
  ({
    name: "CreateServiceNetworkResourceAssociation",
    method: "POST",
    path: "/servicenetworkresourceassociations",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateServiceNetworkResourceAssociationRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "serviceNetworkIdentifier",
          "resourceConfigurationIdentifier",
          "privateDnsEnabled",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateServiceNetworkResourceAssociationRequest,
    output: Schemas_CreateServiceNetworkResourceAssociationResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorServiceQuotaExceededException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const createServiceNetworkServiceAssociationOperation = () =>
  ({
    name: "CreateServiceNetworkServiceAssociation",
    method: "POST",
    path: "/servicenetworkserviceassociations",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateServiceNetworkServiceAssociationRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "serviceNetworkIdentifier",
          "serviceIdentifier",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateServiceNetworkServiceAssociationRequest,
    output: Schemas_CreateServiceNetworkServiceAssociationResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorServiceQuotaExceededException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const createServiceNetworkVpcAssociationOperation = () =>
  ({
    name: "CreateServiceNetworkVpcAssociation",
    method: "POST",
    path: "/servicenetworkvpcassociations",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateServiceNetworkVpcAssociationRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "securityGroupIds",
          "serviceNetworkIdentifier",
          "vpcIdentifier",
          "dnsOptions",
          "privateDnsEnabled",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateServiceNetworkVpcAssociationRequest,
    output: Schemas_CreateServiceNetworkVpcAssociationResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorServiceQuotaExceededException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const createTargetGroupOperation = () =>
  ({
    name: "CreateTargetGroup",
    method: "POST",
    path: "/targetgroups",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateTargetGroupRequest.mapFields(
        FxStruct_pick(["clientToken", "name", "type", "config", "tags"]),
      ),
    },
    input: Schemas_CreateTargetGroupRequest,
    output: Schemas_CreateTargetGroupResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorServiceQuotaExceededException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const deleteAccessLogSubscriptionOperation = () =>
  ({
    name: "DeleteAccessLogSubscription",
    method: "DELETE",
    path: "/accesslogsubscriptions/:accessLogSubscriptionIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteAccessLogSubscriptionRequest.mapFields(
        FxStruct_pick(["accessLogSubscriptionIdentifier"]),
      ),
    },
    input: Schemas_DeleteAccessLogSubscriptionRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const deleteAuthPolicyOperation = () =>
  ({
    name: "DeleteAuthPolicy",
    method: "DELETE",
    path: "/authpolicy/:resourceIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteAuthPolicyRequest.mapFields(
        FxStruct_pick(["resourceIdentifier"]),
      ),
    },
    input: Schemas_DeleteAuthPolicyRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const deleteDomainVerificationOperation = () =>
  ({
    name: "DeleteDomainVerification",
    method: "DELETE",
    path: "/domainverifications/:domainVerificationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDomainVerificationRequest.mapFields(
        FxStruct_pick(["domainVerificationIdentifier"]),
      ),
    },
    input: Schemas_DeleteDomainVerificationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const deleteListenerOperation = () =>
  ({
    name: "DeleteListener",
    method: "DELETE",
    path: "/services/:serviceIdentifier/listeners/:listenerIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteListenerRequest.mapFields(
        FxStruct_pick(["listenerIdentifier", "serviceIdentifier"]),
      ),
    },
    input: Schemas_DeleteListenerRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const deleteResourceConfigurationOperation = () =>
  ({
    name: "DeleteResourceConfiguration",
    method: "DELETE",
    path: "/resourceconfigurations/:resourceConfigurationIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteResourceConfigurationRequest.mapFields(
        FxStruct_pick(["resourceConfigurationIdentifier"]),
      ),
    },
    input: Schemas_DeleteResourceConfigurationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const deleteResourceEndpointAssociationOperation = () =>
  ({
    name: "DeleteResourceEndpointAssociation",
    method: "DELETE",
    path: "/resourceendpointassociations/:resourceEndpointAssociationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteResourceEndpointAssociationRequest.mapFields(
        FxStruct_pick(["resourceEndpointAssociationIdentifier"]),
      ),
    },
    input: Schemas_DeleteResourceEndpointAssociationRequest,
    output: Schemas_DeleteResourceEndpointAssociationResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const deleteResourceGatewayOperation = () =>
  ({
    name: "DeleteResourceGateway",
    method: "DELETE",
    path: "/resourcegateways/:resourceGatewayIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteResourceGatewayRequest.mapFields(
        FxStruct_pick(["resourceGatewayIdentifier"]),
      ),
    },
    input: Schemas_DeleteResourceGatewayRequest,
    output: Schemas_DeleteResourceGatewayResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "DELETE",
    path: "/resourcepolicy/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteResourcePolicyRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_DeleteResourcePolicyRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const deleteRuleOperation = () =>
  ({
    name: "DeleteRule",
    method: "DELETE",
    path: "/services/:serviceIdentifier/listeners/:listenerIdentifier/rules/:ruleIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteRuleRequest.mapFields(
        FxStruct_pick([
          "listenerIdentifier",
          "ruleIdentifier",
          "serviceIdentifier",
        ]),
      ),
    },
    input: Schemas_DeleteRuleRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const deleteServiceOperation = () =>
  ({
    name: "DeleteService",
    method: "DELETE",
    path: "/services/:serviceIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteServiceRequest.mapFields(
        FxStruct_pick(["serviceIdentifier"]),
      ),
    },
    input: Schemas_DeleteServiceRequest,
    output: Schemas_DeleteServiceResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const deleteServiceNetworkOperation = () =>
  ({
    name: "DeleteServiceNetwork",
    method: "DELETE",
    path: "/servicenetworks/:serviceNetworkIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteServiceNetworkRequest.mapFields(
        FxStruct_pick(["serviceNetworkIdentifier"]),
      ),
    },
    input: Schemas_DeleteServiceNetworkRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const deleteServiceNetworkResourceAssociationOperation = () =>
  ({
    name: "DeleteServiceNetworkResourceAssociation",
    method: "DELETE",
    path: "/servicenetworkresourceassociations/:serviceNetworkResourceAssociationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteServiceNetworkResourceAssociationRequest.mapFields(
        FxStruct_pick(["serviceNetworkResourceAssociationIdentifier"]),
      ),
    },
    input: Schemas_DeleteServiceNetworkResourceAssociationRequest,
    output: Schemas_DeleteServiceNetworkResourceAssociationResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const deleteServiceNetworkServiceAssociationOperation = () =>
  ({
    name: "DeleteServiceNetworkServiceAssociation",
    method: "DELETE",
    path: "/servicenetworkserviceassociations/:serviceNetworkServiceAssociationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteServiceNetworkServiceAssociationRequest.mapFields(
        FxStruct_pick(["serviceNetworkServiceAssociationIdentifier"]),
      ),
    },
    input: Schemas_DeleteServiceNetworkServiceAssociationRequest,
    output: Schemas_DeleteServiceNetworkServiceAssociationResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const deleteServiceNetworkVpcAssociationOperation = () =>
  ({
    name: "DeleteServiceNetworkVpcAssociation",
    method: "DELETE",
    path: "/servicenetworkvpcassociations/:serviceNetworkVpcAssociationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteServiceNetworkVpcAssociationRequest.mapFields(
        FxStruct_pick(["serviceNetworkVpcAssociationIdentifier"]),
      ),
    },
    input: Schemas_DeleteServiceNetworkVpcAssociationRequest,
    output: Schemas_DeleteServiceNetworkVpcAssociationResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const deleteTargetGroupOperation = () =>
  ({
    name: "DeleteTargetGroup",
    method: "DELETE",
    path: "/targetgroups/:targetGroupIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteTargetGroupRequest.mapFields(
        FxStruct_pick(["targetGroupIdentifier"]),
      ),
    },
    input: Schemas_DeleteTargetGroupRequest,
    output: Schemas_DeleteTargetGroupResponseContent,
    errors: [
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const deregisterTargetsOperation = () =>
  ({
    name: "DeregisterTargets",
    method: "POST",
    path: "/targetgroups/:targetGroupIdentifier/deregistertargets",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeregisterTargetsRequest.mapFields(
        FxStruct_pick(["targetGroupIdentifier"]),
      ),
      payload: Schemas_DeregisterTargetsRequest.mapFields(
        FxStruct_pick(["targets"]),
      ),
    },
    input: Schemas_DeregisterTargetsRequest,
    output: Schemas_DeregisterTargetsResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const getAccessLogSubscriptionOperation = () =>
  ({
    name: "GetAccessLogSubscription",
    method: "GET",
    path: "/accesslogsubscriptions/:accessLogSubscriptionIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAccessLogSubscriptionRequest.mapFields(
        FxStruct_pick(["accessLogSubscriptionIdentifier"]),
      ),
    },
    input: Schemas_GetAccessLogSubscriptionRequest,
    output: Schemas_GetAccessLogSubscriptionResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const getAuthPolicyOperation = () =>
  ({
    name: "GetAuthPolicy",
    method: "GET",
    path: "/authpolicy/:resourceIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAuthPolicyRequest.mapFields(
        FxStruct_pick(["resourceIdentifier"]),
      ),
    },
    input: Schemas_GetAuthPolicyRequest,
    output: Schemas_GetAuthPolicyResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const getDomainVerificationOperation = () =>
  ({
    name: "GetDomainVerification",
    method: "GET",
    path: "/domainverifications/:domainVerificationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDomainVerificationRequest.mapFields(
        FxStruct_pick(["domainVerificationIdentifier"]),
      ),
    },
    input: Schemas_GetDomainVerificationRequest,
    output: Schemas_GetDomainVerificationResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const getListenerOperation = () =>
  ({
    name: "GetListener",
    method: "GET",
    path: "/services/:serviceIdentifier/listeners/:listenerIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetListenerRequest.mapFields(
        FxStruct_pick(["listenerIdentifier", "serviceIdentifier"]),
      ),
    },
    input: Schemas_GetListenerRequest,
    output: Schemas_GetListenerResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const getResourceConfigurationOperation = () =>
  ({
    name: "GetResourceConfiguration",
    method: "GET",
    path: "/resourceconfigurations/:resourceConfigurationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetResourceConfigurationRequest.mapFields(
        FxStruct_pick(["resourceConfigurationIdentifier"]),
      ),
    },
    input: Schemas_GetResourceConfigurationRequest,
    output: Schemas_GetResourceConfigurationResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const getResourceGatewayOperation = () =>
  ({
    name: "GetResourceGateway",
    method: "GET",
    path: "/resourcegateways/:resourceGatewayIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetResourceGatewayRequest.mapFields(
        FxStruct_pick(["resourceGatewayIdentifier"]),
      ),
    },
    input: Schemas_GetResourceGatewayRequest,
    output: Schemas_GetResourceGatewayResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "GET",
    path: "/resourcepolicy/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetResourcePolicyRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_GetResourcePolicyRequest,
    output: Schemas_GetResourcePolicyResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const getRuleOperation = () =>
  ({
    name: "GetRule",
    method: "GET",
    path: "/services/:serviceIdentifier/listeners/:listenerIdentifier/rules/:ruleIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRuleRequest.mapFields(
        FxStruct_pick([
          "listenerIdentifier",
          "ruleIdentifier",
          "serviceIdentifier",
        ]),
      ),
    },
    input: Schemas_GetRuleRequest,
    output: Schemas_GetRuleResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const getServiceOperation = () =>
  ({
    name: "GetService",
    method: "GET",
    path: "/services/:serviceIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetServiceRequest.mapFields(
        FxStruct_pick(["serviceIdentifier"]),
      ),
    },
    input: Schemas_GetServiceRequest,
    output: Schemas_GetServiceResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const getServiceNetworkOperation = () =>
  ({
    name: "GetServiceNetwork",
    method: "GET",
    path: "/servicenetworks/:serviceNetworkIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetServiceNetworkRequest.mapFields(
        FxStruct_pick(["serviceNetworkIdentifier"]),
      ),
    },
    input: Schemas_GetServiceNetworkRequest,
    output: Schemas_GetServiceNetworkResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const getServiceNetworkResourceAssociationOperation = () =>
  ({
    name: "GetServiceNetworkResourceAssociation",
    method: "GET",
    path: "/servicenetworkresourceassociations/:serviceNetworkResourceAssociationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetServiceNetworkResourceAssociationRequest.mapFields(
        FxStruct_pick(["serviceNetworkResourceAssociationIdentifier"]),
      ),
    },
    input: Schemas_GetServiceNetworkResourceAssociationRequest,
    output: Schemas_GetServiceNetworkResourceAssociationResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const getServiceNetworkServiceAssociationOperation = () =>
  ({
    name: "GetServiceNetworkServiceAssociation",
    method: "GET",
    path: "/servicenetworkserviceassociations/:serviceNetworkServiceAssociationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetServiceNetworkServiceAssociationRequest.mapFields(
        FxStruct_pick(["serviceNetworkServiceAssociationIdentifier"]),
      ),
    },
    input: Schemas_GetServiceNetworkServiceAssociationRequest,
    output: Schemas_GetServiceNetworkServiceAssociationResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const getServiceNetworkVpcAssociationOperation = () =>
  ({
    name: "GetServiceNetworkVpcAssociation",
    method: "GET",
    path: "/servicenetworkvpcassociations/:serviceNetworkVpcAssociationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetServiceNetworkVpcAssociationRequest.mapFields(
        FxStruct_pick(["serviceNetworkVpcAssociationIdentifier"]),
      ),
    },
    input: Schemas_GetServiceNetworkVpcAssociationRequest,
    output: Schemas_GetServiceNetworkVpcAssociationResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const getTargetGroupOperation = () =>
  ({
    name: "GetTargetGroup",
    method: "GET",
    path: "/targetgroups/:targetGroupIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTargetGroupRequest.mapFields(
        FxStruct_pick(["targetGroupIdentifier"]),
      ),
    },
    input: Schemas_GetTargetGroupRequest,
    output: Schemas_GetTargetGroupResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const listAccessLogSubscriptionsOperation = () =>
  ({
    name: "ListAccessLogSubscriptions",
    method: "GET",
    path: "/accesslogsubscriptions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAccessLogSubscriptionsRequest.mapFields(
        FxStruct_pick(["resourceIdentifier", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListAccessLogSubscriptionsRequest,
    output: Schemas_ListAccessLogSubscriptionsResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const listDomainVerificationsOperation = () =>
  ({
    name: "ListDomainVerifications",
    method: "GET",
    path: "/domainverifications",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDomainVerificationsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListDomainVerificationsRequest,
    output: Schemas_ListDomainVerificationsResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const listListenersOperation = () =>
  ({
    name: "ListListeners",
    method: "GET",
    path: "/services/:serviceIdentifier/listeners",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListListenersRequest.mapFields(
        FxStruct_pick(["serviceIdentifier"]),
      ),
      query: Schemas_ListListenersRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListListenersRequest,
    output: Schemas_ListListenersResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const listResourceConfigurationsOperation = () =>
  ({
    name: "ListResourceConfigurations",
    method: "GET",
    path: "/resourceconfigurations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListResourceConfigurationsRequest.mapFields(
        FxStruct_pick([
          "domainVerificationIdentifier",
          "resourceConfigurationGroupIdentifier",
          "maxResults",
          "nextToken",
          "resourceGatewayIdentifier",
        ]),
      ),
    },
    input: Schemas_ListResourceConfigurationsRequest,
    output: Schemas_ListResourceConfigurationsResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const listResourceEndpointAssociationsOperation = () =>
  ({
    name: "ListResourceEndpointAssociations",
    method: "GET",
    path: "/resourceendpointassociations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListResourceEndpointAssociationsRequest.mapFields(
        FxStruct_pick([
          "vpcEndpointOwner",
          "resourceEndpointAssociationIdentifier",
          "maxResults",
          "nextToken",
          "resourceConfigurationIdentifier",
          "vpcEndpointId",
        ]),
      ),
    },
    input: Schemas_ListResourceEndpointAssociationsRequest,
    output: Schemas_ListResourceEndpointAssociationsResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const listResourceGatewaysOperation = () =>
  ({
    name: "ListResourceGateways",
    method: "GET",
    path: "/resourcegateways",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListResourceGatewaysRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListResourceGatewaysRequest,
    output: Schemas_ListResourceGatewaysResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const listRulesOperation = () =>
  ({
    name: "ListRules",
    method: "GET",
    path: "/services/:serviceIdentifier/listeners/:listenerIdentifier/rules",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRulesRequest.mapFields(
        FxStruct_pick(["listenerIdentifier", "serviceIdentifier"]),
      ),
      query: Schemas_ListRulesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListRulesRequest,
    output: Schemas_ListRulesResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const listServiceNetworkResourceAssociationsOperation = () =>
  ({
    name: "ListServiceNetworkResourceAssociations",
    method: "GET",
    path: "/servicenetworkresourceassociations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListServiceNetworkResourceAssociationsRequest.mapFields(
        FxStruct_pick([
          "includeChildren",
          "maxResults",
          "nextToken",
          "serviceNetworkIdentifier",
          "resourceConfigurationIdentifier",
        ]),
      ),
    },
    input: Schemas_ListServiceNetworkResourceAssociationsRequest,
    output: Schemas_ListServiceNetworkResourceAssociationsResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const listServiceNetworkServiceAssociationsOperation = () =>
  ({
    name: "ListServiceNetworkServiceAssociations",
    method: "GET",
    path: "/servicenetworkserviceassociations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListServiceNetworkServiceAssociationsRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "serviceNetworkIdentifier",
          "serviceIdentifier",
        ]),
      ),
    },
    input: Schemas_ListServiceNetworkServiceAssociationsRequest,
    output: Schemas_ListServiceNetworkServiceAssociationsResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const listServiceNetworkVpcAssociationsOperation = () =>
  ({
    name: "ListServiceNetworkVpcAssociations",
    method: "GET",
    path: "/servicenetworkvpcassociations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListServiceNetworkVpcAssociationsRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "serviceNetworkIdentifier",
          "vpcIdentifier",
        ]),
      ),
    },
    input: Schemas_ListServiceNetworkVpcAssociationsRequest,
    output: Schemas_ListServiceNetworkVpcAssociationsResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const listServiceNetworkVpcEndpointAssociationsOperation = () =>
  ({
    name: "ListServiceNetworkVpcEndpointAssociations",
    method: "GET",
    path: "/servicenetworkvpcendpointassociations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListServiceNetworkVpcEndpointAssociationsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "serviceNetworkIdentifier"]),
      ),
    },
    input: Schemas_ListServiceNetworkVpcEndpointAssociationsRequest,
    output: Schemas_ListServiceNetworkVpcEndpointAssociationsResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const listServiceNetworksOperation = () =>
  ({
    name: "ListServiceNetworks",
    method: "GET",
    path: "/servicenetworks",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListServiceNetworksRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListServiceNetworksRequest,
    output: Schemas_ListServiceNetworksResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const listServicesOperation = () =>
  ({
    name: "ListServices",
    method: "GET",
    path: "/services",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListServicesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListServicesRequest,
    output: Schemas_ListServicesResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const listTargetGroupsOperation = () =>
  ({
    name: "ListTargetGroups",
    method: "GET",
    path: "/targetgroups",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTargetGroupsRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "vpcIdentifier",
          "targetGroupType",
        ]),
      ),
    },
    input: Schemas_ListTargetGroupsRequest,
    output: Schemas_ListTargetGroupsResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const listTargetsOperation = () =>
  ({
    name: "ListTargets",
    method: "POST",
    path: "/targetgroups/:targetGroupIdentifier/listtargets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTargetsRequest.mapFields(
        FxStruct_pick(["targetGroupIdentifier"]),
      ),
      query: Schemas_ListTargetsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
      payload: Schemas_ListTargetsRequest.mapFields(FxStruct_pick(["targets"])),
    },
    input: Schemas_ListTargetsRequest,
    output: Schemas_ListTargetsResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const putAuthPolicyOperation = () =>
  ({
    name: "PutAuthPolicy",
    method: "PUT",
    path: "/authpolicy/:resourceIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutAuthPolicyRequest.mapFields(
        FxStruct_pick(["resourceIdentifier"]),
      ),
      payload: Schemas_PutAuthPolicyRequest.mapFields(
        FxStruct_pick(["policy"]),
      ),
    },
    input: Schemas_PutAuthPolicyRequest,
    output: Schemas_PutAuthPolicyResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "PUT",
    path: "/resourcepolicy/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutResourcePolicyRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_PutResourcePolicyRequest.mapFields(
        FxStruct_pick(["policy"]),
      ),
    },
    input: Schemas_PutResourcePolicyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const registerTargetsOperation = () =>
  ({
    name: "RegisterTargets",
    method: "POST",
    path: "/targetgroups/:targetGroupIdentifier/registertargets",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RegisterTargetsRequest.mapFields(
        FxStruct_pick(["targetGroupIdentifier"]),
      ),
      payload: Schemas_RegisterTargetsRequest.mapFields(
        FxStruct_pick(["targets"]),
      ),
    },
    input: Schemas_RegisterTargetsRequest,
    output: Schemas_RegisterTargetsResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorServiceQuotaExceededException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const startDomainVerificationOperation = () =>
  ({
    name: "StartDomainVerification",
    method: "POST",
    path: "/domainverifications",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_StartDomainVerificationRequest.mapFields(
        FxStruct_pick(["clientToken", "domainName", "tags"]),
      ),
    },
    input: Schemas_StartDomainVerificationRequest,
    output: Schemas_StartDomainVerificationResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorServiceQuotaExceededException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const updateAccessLogSubscriptionOperation = () =>
  ({
    name: "UpdateAccessLogSubscription",
    method: "PATCH",
    path: "/accesslogsubscriptions/:accessLogSubscriptionIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAccessLogSubscriptionRequest.mapFields(
        FxStruct_pick(["accessLogSubscriptionIdentifier"]),
      ),
      payload: Schemas_UpdateAccessLogSubscriptionRequest.mapFields(
        FxStruct_pick(["destinationArn"]),
      ),
    },
    input: Schemas_UpdateAccessLogSubscriptionRequest,
    output: Schemas_UpdateAccessLogSubscriptionResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const updateListenerOperation = () =>
  ({
    name: "UpdateListener",
    method: "PATCH",
    path: "/services/:serviceIdentifier/listeners/:listenerIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateListenerRequest.mapFields(
        FxStruct_pick(["listenerIdentifier", "serviceIdentifier"]),
      ),
      payload: Schemas_UpdateListenerRequest.mapFields(
        FxStruct_pick(["defaultAction"]),
      ),
    },
    input: Schemas_UpdateListenerRequest,
    output: Schemas_UpdateListenerResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorServiceQuotaExceededException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const updateResourceConfigurationOperation = () =>
  ({
    name: "UpdateResourceConfiguration",
    method: "PATCH",
    path: "/resourceconfigurations/:resourceConfigurationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateResourceConfigurationRequest.mapFields(
        FxStruct_pick(["resourceConfigurationIdentifier"]),
      ),
      payload: Schemas_UpdateResourceConfigurationRequest.mapFields(
        FxStruct_pick([
          "resourceConfigurationDefinition",
          "allowAssociationToShareableServiceNetwork",
          "portRanges",
        ]),
      ),
    },
    input: Schemas_UpdateResourceConfigurationRequest,
    output: Schemas_UpdateResourceConfigurationResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorServiceQuotaExceededException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const updateResourceGatewayOperation = () =>
  ({
    name: "UpdateResourceGateway",
    method: "PATCH",
    path: "/resourcegateways/:resourceGatewayIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateResourceGatewayRequest.mapFields(
        FxStruct_pick(["resourceGatewayIdentifier"]),
      ),
      payload: Schemas_UpdateResourceGatewayRequest.mapFields(
        FxStruct_pick(["securityGroupIds"]),
      ),
    },
    input: Schemas_UpdateResourceGatewayRequest,
    output: Schemas_UpdateResourceGatewayResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const updateRuleOperation = () =>
  ({
    name: "UpdateRule",
    method: "PATCH",
    path: "/services/:serviceIdentifier/listeners/:listenerIdentifier/rules/:ruleIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateRuleRequest.mapFields(
        FxStruct_pick([
          "listenerIdentifier",
          "ruleIdentifier",
          "serviceIdentifier",
        ]),
      ),
      payload: Schemas_UpdateRuleRequest.mapFields(
        FxStruct_pick(["match", "action", "priority"]),
      ),
    },
    input: Schemas_UpdateRuleRequest,
    output: Schemas_UpdateRuleResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorServiceQuotaExceededException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const updateServiceOperation = () =>
  ({
    name: "UpdateService",
    method: "PATCH",
    path: "/services/:serviceIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateServiceRequest.mapFields(
        FxStruct_pick(["serviceIdentifier"]),
      ),
      payload: Schemas_UpdateServiceRequest.mapFields(
        FxStruct_pick(["certificateArn", "idleTimeoutSeconds", "authType"]),
      ),
    },
    input: Schemas_UpdateServiceRequest,
    output: Schemas_UpdateServiceResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorServiceQuotaExceededException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const updateServiceNetworkOperation = () =>
  ({
    name: "UpdateServiceNetwork",
    method: "PATCH",
    path: "/servicenetworks/:serviceNetworkIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateServiceNetworkRequest.mapFields(
        FxStruct_pick(["serviceNetworkIdentifier"]),
      ),
      payload: Schemas_UpdateServiceNetworkRequest.mapFields(
        FxStruct_pick(["authType"]),
      ),
    },
    input: Schemas_UpdateServiceNetworkRequest,
    output: Schemas_UpdateServiceNetworkResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const updateServiceNetworkVpcAssociationOperation = () =>
  ({
    name: "UpdateServiceNetworkVpcAssociation",
    method: "PATCH",
    path: "/servicenetworkvpcassociations/:serviceNetworkVpcAssociationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateServiceNetworkVpcAssociationRequest.mapFields(
        FxStruct_pick(["serviceNetworkVpcAssociationIdentifier"]),
      ),
      payload: Schemas_UpdateServiceNetworkVpcAssociationRequest.mapFields(
        FxStruct_pick(["securityGroupIds", "dnsOptions", "privateDnsEnabled"]),
      ),
    },
    input: Schemas_UpdateServiceNetworkVpcAssociationRequest,
    output: Schemas_UpdateServiceNetworkVpcAssociationResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

const updateTargetGroupOperation = () =>
  ({
    name: "UpdateTargetGroup",
    method: "PATCH",
    path: "/targetgroups/:targetGroupIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateTargetGroupRequest.mapFields(
        FxStruct_pick(["targetGroupIdentifier"]),
      ),
      payload: Schemas_UpdateTargetGroupRequest.mapFields(
        FxStruct_pick(["healthCheck"]),
      ),
    },
    input: Schemas_UpdateTargetGroupRequest,
    output: Schemas_UpdateTargetGroupResponseContent,
    errors: [
      vpcLatticeErrorAccessDeniedException,
      vpcLatticeErrorConflictException,
      vpcLatticeErrorInternalServerException,
      vpcLatticeErrorResourceNotFoundException,
      vpcLatticeErrorServiceQuotaExceededException,
      vpcLatticeErrorThrottlingException,
      vpcLatticeErrorValidationException,
    ],
  }) as const;

/** Updates the listener rules in a batch. You can use this operation to change the priority of listener rules. This can be useful when bulk updating or swapping rule priority. */
export const makeBatchUpdateRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(batchUpdateRuleOperation()),
  );

/** Enables access logs to be sent to Amazon CloudWatch, Amazon S3, and Amazon Kinesis Data Firehose. The service network owner can use the access logs to audit the services in the network. The service network owner can only see access logs from clients and services that are associated with their service network. Access log entries represent traffic originated from VPCs associated with that network. For more information, see Access logs in the Amazon VPC Lattice User Guide. */
export const makeCreateAccessLogSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      createAccessLogSubscriptionOperation(),
    ),
  );

/** Creates a listener for a service. Before you start using your Amazon VPC Lattice service, you must add one or more listeners. A listener is a process that checks for connection requests to your services. For more information, see Listeners in the Amazon VPC Lattice User Guide. */
export const makeCreateListener = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(createListenerOperation()),
  );

/** Creates a resource configuration. A resource configuration defines a specific resource. You can associate a resource configuration with a service network or a VPC endpoint. */
export const makeCreateResourceConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      createResourceConfigurationOperation(),
    ),
  );

/** A resource gateway is a point of ingress into the VPC where a resource resides. It spans multiple Availability Zones. For your resource to be accessible from all Availability Zones, you should create your resource gateways to span as many Availability Zones as possible. A VPC can have multiple resource gateways. */
export const makeCreateResourceGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(createResourceGatewayOperation()),
  );

/** Creates a listener rule. Each listener has a default rule for checking connection requests, but you can define additional rules. Each rule consists of a priority, one or more actions, and one or more conditions. For more information, see Listener rules in the Amazon VPC Lattice User Guide. */
export const makeCreateRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(createRuleOperation()),
  );

/** Creates a service. A service is any software application that can run on instances containers, or serverless functions within an account or virtual private cloud (VPC). */
export const makeCreateService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(createServiceOperation()),
  );

/** Creates a service network. A service network is a logical boundary for a collection of services. You can associate services and VPCs with a service network. */
export const makeCreateServiceNetwork = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(createServiceNetworkOperation()),
  );

/** Associates the specified service network with the specified resource configuration. This allows the resource configuration to receive connections through the service network, including through a service network VPC endpoint. */
export const makeCreateServiceNetworkResourceAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      createServiceNetworkResourceAssociationOperation(),
    ),
  );

/** Associates the specified service with the specified service network. For more information, see Manage service associations in the Amazon VPC Lattice User Guide. */
export const makeCreateServiceNetworkServiceAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      createServiceNetworkServiceAssociationOperation(),
    ),
  );

/** Associates a VPC with a service network. When you associate a VPC with the service network, it enables all the resources within that VPC to be clients and communicate with other services in the service network. For more information, see Manage VPC associations in the Amazon VPC Lattice User Guide. */
export const makeCreateServiceNetworkVpcAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      createServiceNetworkVpcAssociationOperation(),
    ),
  );

/** Creates a target group. A target group is a collection of targets, or compute resources, that run your application or service. A target group can only be used by a single service. */
export const makeCreateTargetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(createTargetGroupOperation()),
  );

/** Deletes the specified access log subscription. Success means AWS accepted the request. */
export const makeDeleteAccessLogSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      deleteAccessLogSubscriptionOperation(),
    ),
  );

/** Deletes the specified auth policy. If an auth is set to AWS_IAM and the auth policy is deleted, all requests are denied. If you are trying to remove the auth policy completely, you must set the auth type to NONE. If auth is enabled on the resource, but no auth policy is set, all requests are denied. Success means AWS accepted the request. */
export const makeDeleteAuthPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(deleteAuthPolicyOperation()),
  );

/** Deletes the specified domain verification. Success means AWS accepted the request. */
export const makeDeleteDomainVerification = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(deleteDomainVerificationOperation()),
  );

/** Deletes the specified listener. Success means AWS accepted the request. */
export const makeDeleteListener = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(deleteListenerOperation()),
  );

/** Deletes the specified resource configuration. Success means AWS accepted the request. */
export const makeDeleteResourceConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      deleteResourceConfigurationOperation(),
    ),
  );

/** Disassociates the resource configuration from the resource VPC endpoint. */
export const makeDeleteResourceEndpointAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      deleteResourceEndpointAssociationOperation(),
    ),
  );

/** Deletes the specified resource gateway. */
export const makeDeleteResourceGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(deleteResourceGatewayOperation()),
  );

/** Deletes the specified resource policy. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(deleteResourcePolicyOperation()),
  );

/** Deletes a listener rule. Each listener has a default rule for checking connection requests, but you can define additional rules. Each rule consists of a priority, one or more actions, and one or more conditions. You can delete additional listener rules, but you cannot delete the default rule. Success means AWS accepted the request. */
export const makeDeleteRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(deleteRuleOperation()),
  );

/** Deletes a service. A service can't be deleted if it's associated with a service network. If you delete a service, all resources related to the service, such as the resource policy, auth policy, listeners, listener rules, and access log subscriptions, are also deleted. For more information, see Delete a service in the Amazon VPC Lattice User Guide. */
export const makeDeleteService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(deleteServiceOperation()),
  );

/** Deletes a service network. You can only delete the service network if there is no service or VPC associated with it. If you delete a service network, all resources related to the service network, such as the resource policy, auth policy, and access log subscriptions, are also deleted. For more information, see Delete a service network in the Amazon VPC Lattice User Guide. Success means AWS accepted the request. */
export const makeDeleteServiceNetwork = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(deleteServiceNetworkOperation()),
  );

/** Deletes the association between a service network and a resource configuration. */
export const makeDeleteServiceNetworkResourceAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      deleteServiceNetworkResourceAssociationOperation(),
    ),
  );

/** Deletes the association between a service and a service network. This operation fails if an association is still in progress. */
export const makeDeleteServiceNetworkServiceAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      deleteServiceNetworkServiceAssociationOperation(),
    ),
  );

/** Disassociates the VPC from the service network. You can't disassociate the VPC if there is a create or update association in progress. */
export const makeDeleteServiceNetworkVpcAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      deleteServiceNetworkVpcAssociationOperation(),
    ),
  );

/** Deletes a target group. You can't delete a target group if it is used in a listener rule or if the target group creation is in progress. */
export const makeDeleteTargetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(deleteTargetGroupOperation()),
  );

/** Deregisters the specified targets from the specified target group. */
export const makeDeregisterTargets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(deregisterTargetsOperation()),
  );

/** Retrieves information about the specified access log subscription. */
export const makeGetAccessLogSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(getAccessLogSubscriptionOperation()),
  );

/** Retrieves information about the auth policy for the specified service or service network. */
export const makeGetAuthPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(getAuthPolicyOperation()),
  );

/** Retrieves information about a domain verification.ß */
export const makeGetDomainVerification = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(getDomainVerificationOperation()),
  );

/** Retrieves information about the specified listener for the specified service. */
export const makeGetListener = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(getListenerOperation()),
  );

/** Retrieves information about the specified resource configuration. */
export const makeGetResourceConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(getResourceConfigurationOperation()),
  );

/** Retrieves information about the specified resource gateway. */
export const makeGetResourceGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(getResourceGatewayOperation()),
  );

/** Retrieves information about the specified resource policy. The resource policy is an IAM policy created on behalf of the resource owner when they share a resource. */
export const makeGetResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(getResourcePolicyOperation()),
  );

/** Retrieves information about the specified listener rules. You can also retrieve information about the default listener rule. For more information, see Listener rules in the Amazon VPC Lattice User Guide. */
export const makeGetRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(getRuleOperation()),
  );

/** Retrieves information about the specified service. */
export const makeGetService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(getServiceOperation()),
  );

/** Retrieves information about the specified service network. */
export const makeGetServiceNetwork = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(getServiceNetworkOperation()),
  );

/** Retrieves information about the specified association between a service network and a resource configuration. */
export const makeGetServiceNetworkResourceAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      getServiceNetworkResourceAssociationOperation(),
    ),
  );

/** Retrieves information about the specified association between a service network and a service. */
export const makeGetServiceNetworkServiceAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      getServiceNetworkServiceAssociationOperation(),
    ),
  );

/** Retrieves information about the specified association between a service network and a VPC. */
export const makeGetServiceNetworkVpcAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      getServiceNetworkVpcAssociationOperation(),
    ),
  );

/** Retrieves information about the specified target group. */
export const makeGetTargetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(getTargetGroupOperation()),
  );

/** Lists the access log subscriptions for the specified service network or service. This call returns one page. Use listAccessLogSubscriptionsPages to read subsequent pages. */
export const makeListAccessLogSubscriptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(listAccessLogSubscriptionsOperation()),
  );

/** Lists the domain verifications. This call returns one page. Use listDomainVerificationsPages to read subsequent pages. */
export const makeListDomainVerifications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(listDomainVerificationsOperation()),
  );

/** Lists the listeners for the specified service. This call returns one page. Use listListenersPages to read subsequent pages. */
export const makeListListeners = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(listListenersOperation()),
  );

/** Lists the resource configurations owned by or shared with this account. This call returns one page. Use listResourceConfigurationsPages to read subsequent pages. */
export const makeListResourceConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(listResourceConfigurationsOperation()),
  );

/** Lists the associations for the specified VPC endpoint. This call returns one page. Use listResourceEndpointAssociationsPages to read subsequent pages. */
export const makeListResourceEndpointAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      listResourceEndpointAssociationsOperation(),
    ),
  );

/** Lists the resource gateways that you own or that were shared with you. This call returns one page. Use listResourceGatewaysPages to read subsequent pages. */
export const makeListResourceGateways = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(listResourceGatewaysOperation()),
  );

/** Lists the rules for the specified listener. This call returns one page. Use listRulesPages to read subsequent pages. */
export const makeListRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(listRulesOperation()),
  );

/** Lists the associations between a service network and a resource configuration. This call returns one page. Use listServiceNetworkResourceAssociationsPages to read subsequent pages. */
export const makeListServiceNetworkResourceAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      listServiceNetworkResourceAssociationsOperation(),
    ),
  );

/** Lists the associations between a service network and a service. You can filter the list either by service or service network. You must provide either the service network identifier or the service identifier. This call returns one page. Use listServiceNetworkServiceAssociationsPages to read subsequent pages. */
export const makeListServiceNetworkServiceAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      listServiceNetworkServiceAssociationsOperation(),
    ),
  );

/** Lists the associations between a service network and a VPC. You can filter the list either by VPC or service network. You must provide either the ID of the service network identifier or the ID of the VPC. This call returns one page. Use listServiceNetworkVpcAssociationsPages to read subsequent pages. */
export const makeListServiceNetworkVpcAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      listServiceNetworkVpcAssociationsOperation(),
    ),
  );

/** Lists the associations between a service network and a VPC endpoint. This call returns one page. Use listServiceNetworkVpcEndpointAssociationsPages to read subsequent pages. */
export const makeListServiceNetworkVpcEndpointAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      listServiceNetworkVpcEndpointAssociationsOperation(),
    ),
  );

/** Lists the service networks owned by or shared with this account. The account ID in the ARN shows which account owns the service network. This call returns one page. Use listServiceNetworksPages to read subsequent pages. */
export const makeListServiceNetworks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(listServiceNetworksOperation()),
  );

/** Lists the services owned by the caller account or shared with the caller account. This call returns one page. Use listServicesPages to read subsequent pages. */
export const makeListServices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(listServicesOperation()),
  );

/** Lists the tags for the specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(listTagsForResourceOperation()),
  );

/** Lists your target groups. You can narrow your search by using the filters below in your request. This call returns one page. Use listTargetGroupsPages to read subsequent pages. */
export const makeListTargetGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(listTargetGroupsOperation()),
  );

/** Lists the targets for the target group. By default, all targets are included. You can use this API to check the health status of targets. You can also ﬁlter the results by target. This call returns one page. Use listTargetsPages to read subsequent pages. */
export const makeListTargets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(listTargetsOperation()),
  );

/** Creates or updates the auth policy. The policy string in JSON must not contain newlines or blank lines. */
export const makePutAuthPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(putAuthPolicyOperation()),
  );

/** Attaches a resource-based permission policy to a service or service network. The policy must contain the same actions and condition statements as the Amazon Web Services Resource Access Manager permission for sharing services and service networks. Success means AWS accepted the request. */
export const makePutResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(putResourcePolicyOperation()),
  );

/** Registers the targets with the target group. If it's a Lambda target, you can only have one target in a target group. */
export const makeRegisterTargets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(registerTargetsOperation()),
  );

/** Starts the domain verification process for a custom domain name. */
export const makeStartDomainVerification = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(startDomainVerificationOperation()),
  );

/** Adds the specified tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(tagResourceOperation()),
  );

/** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(untagResourceOperation()),
  );

/** Updates the specified access log subscription. */
export const makeUpdateAccessLogSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      updateAccessLogSubscriptionOperation(),
    ),
  );

/** Updates the specified listener for the specified service. */
export const makeUpdateListener = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(updateListenerOperation()),
  );

/** Updates the specified resource configuration. */
export const makeUpdateResourceConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      updateResourceConfigurationOperation(),
    ),
  );

/** Updates the specified resource gateway. */
export const makeUpdateResourceGateway = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(updateResourceGatewayOperation()),
  );

/** Updates a specified rule for the listener. You can't modify a default listener rule. To modify a default listener rule, use UpdateListener. */
export const makeUpdateRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(updateRuleOperation()),
  );

/** Updates the specified service. */
export const makeUpdateService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(updateServiceOperation()),
  );

/** Updates the specified service network. */
export const makeUpdateServiceNetwork = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(updateServiceNetworkOperation()),
  );

/** Updates the service network and VPC association. If you add a security group to the service network and VPC association, the association must continue to have at least one security group. You can add or edit security groups at any time. However, to remove all security groups, you must first delete the association and then recreate it without security groups. */
export const makeUpdateServiceNetworkVpcAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      updateServiceNetworkVpcAssociationOperation(),
    ),
  );

/** Updates the specified target group. */
export const makeUpdateTargetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(updateTargetGroupOperation()),
  );

/** The makeVPCLatticeClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeVPCLatticeClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(vpcLatticeService);
    const bindOperationPages = aws.bindOperationPages(vpcLatticeService);
    const listAccessLogSubscriptionsOperationDefinition =
      listAccessLogSubscriptionsOperation();
    const listDomainVerificationsOperationDefinition =
      listDomainVerificationsOperation();
    const listListenersOperationDefinition = listListenersOperation();
    const listResourceConfigurationsOperationDefinition =
      listResourceConfigurationsOperation();
    const listResourceEndpointAssociationsOperationDefinition =
      listResourceEndpointAssociationsOperation();
    const listResourceGatewaysOperationDefinition =
      listResourceGatewaysOperation();
    const listRulesOperationDefinition = listRulesOperation();
    const listServiceNetworkResourceAssociationsOperationDefinition =
      listServiceNetworkResourceAssociationsOperation();
    const listServiceNetworkServiceAssociationsOperationDefinition =
      listServiceNetworkServiceAssociationsOperation();
    const listServiceNetworkVpcAssociationsOperationDefinition =
      listServiceNetworkVpcAssociationsOperation();
    const listServiceNetworkVpcEndpointAssociationsOperationDefinition =
      listServiceNetworkVpcEndpointAssociationsOperation();
    const listServiceNetworksOperationDefinition =
      listServiceNetworksOperation();
    const listServicesOperationDefinition = listServicesOperation();
    const listTargetGroupsOperationDefinition = listTargetGroupsOperation();
    const listTargetsOperationDefinition = listTargetsOperation();
    return {
      /** Updates the listener rules in a batch. You can use this operation to change the priority of listener rules. This can be useful when bulk updating or swapping rule priority. */
      batchUpdateRule: bindOperation(batchUpdateRuleOperation()),
      /** Enables access logs to be sent to Amazon CloudWatch, Amazon S3, and Amazon Kinesis Data Firehose. The service network owner can use the access logs to audit the services in the network. The service network owner can only see access logs from clients and services that are associated with their service network. Access log entries represent traffic originated from VPCs associated with that network. For more information, see Access logs in the Amazon VPC Lattice User Guide. */
      createAccessLogSubscription: bindOperation(
        createAccessLogSubscriptionOperation(),
      ),
      /** Creates a listener for a service. Before you start using your Amazon VPC Lattice service, you must add one or more listeners. A listener is a process that checks for connection requests to your services. For more information, see Listeners in the Amazon VPC Lattice User Guide. */
      createListener: bindOperation(createListenerOperation()),
      /** Creates a resource configuration. A resource configuration defines a specific resource. You can associate a resource configuration with a service network or a VPC endpoint. */
      createResourceConfiguration: bindOperation(
        createResourceConfigurationOperation(),
      ),
      /** A resource gateway is a point of ingress into the VPC where a resource resides. It spans multiple Availability Zones. For your resource to be accessible from all Availability Zones, you should create your resource gateways to span as many Availability Zones as possible. A VPC can have multiple resource gateways. */
      createResourceGateway: bindOperation(createResourceGatewayOperation()),
      /** Creates a listener rule. Each listener has a default rule for checking connection requests, but you can define additional rules. Each rule consists of a priority, one or more actions, and one or more conditions. For more information, see Listener rules in the Amazon VPC Lattice User Guide. */
      createRule: bindOperation(createRuleOperation()),
      /** Creates a service. A service is any software application that can run on instances containers, or serverless functions within an account or virtual private cloud (VPC). */
      createService: bindOperation(createServiceOperation()),
      /** Creates a service network. A service network is a logical boundary for a collection of services. You can associate services and VPCs with a service network. */
      createServiceNetwork: bindOperation(createServiceNetworkOperation()),
      /** Associates the specified service network with the specified resource configuration. This allows the resource configuration to receive connections through the service network, including through a service network VPC endpoint. */
      createServiceNetworkResourceAssociation: bindOperation(
        createServiceNetworkResourceAssociationOperation(),
      ),
      /** Associates the specified service with the specified service network. For more information, see Manage service associations in the Amazon VPC Lattice User Guide. */
      createServiceNetworkServiceAssociation: bindOperation(
        createServiceNetworkServiceAssociationOperation(),
      ),
      /** Associates a VPC with a service network. When you associate a VPC with the service network, it enables all the resources within that VPC to be clients and communicate with other services in the service network. For more information, see Manage VPC associations in the Amazon VPC Lattice User Guide. */
      createServiceNetworkVpcAssociation: bindOperation(
        createServiceNetworkVpcAssociationOperation(),
      ),
      /** Creates a target group. A target group is a collection of targets, or compute resources, that run your application or service. A target group can only be used by a single service. */
      createTargetGroup: bindOperation(createTargetGroupOperation()),
      /** Deletes the specified access log subscription. Success means AWS accepted the request. */
      deleteAccessLogSubscription: bindOperation(
        deleteAccessLogSubscriptionOperation(),
      ),
      /** Deletes the specified auth policy. If an auth is set to AWS_IAM and the auth policy is deleted, all requests are denied. If you are trying to remove the auth policy completely, you must set the auth type to NONE. If auth is enabled on the resource, but no auth policy is set, all requests are denied. Success means AWS accepted the request. */
      deleteAuthPolicy: bindOperation(deleteAuthPolicyOperation()),
      /** Deletes the specified domain verification. Success means AWS accepted the request. */
      deleteDomainVerification: bindOperation(
        deleteDomainVerificationOperation(),
      ),
      /** Deletes the specified listener. Success means AWS accepted the request. */
      deleteListener: bindOperation(deleteListenerOperation()),
      /** Deletes the specified resource configuration. Success means AWS accepted the request. */
      deleteResourceConfiguration: bindOperation(
        deleteResourceConfigurationOperation(),
      ),
      /** Disassociates the resource configuration from the resource VPC endpoint. */
      deleteResourceEndpointAssociation: bindOperation(
        deleteResourceEndpointAssociationOperation(),
      ),
      /** Deletes the specified resource gateway. */
      deleteResourceGateway: bindOperation(deleteResourceGatewayOperation()),
      /** Deletes the specified resource policy. Success means AWS accepted the request. */
      deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
      /** Deletes a listener rule. Each listener has a default rule for checking connection requests, but you can define additional rules. Each rule consists of a priority, one or more actions, and one or more conditions. You can delete additional listener rules, but you cannot delete the default rule. Success means AWS accepted the request. */
      deleteRule: bindOperation(deleteRuleOperation()),
      /** Deletes a service. A service can't be deleted if it's associated with a service network. If you delete a service, all resources related to the service, such as the resource policy, auth policy, listeners, listener rules, and access log subscriptions, are also deleted. For more information, see Delete a service in the Amazon VPC Lattice User Guide. */
      deleteService: bindOperation(deleteServiceOperation()),
      /** Deletes a service network. You can only delete the service network if there is no service or VPC associated with it. If you delete a service network, all resources related to the service network, such as the resource policy, auth policy, and access log subscriptions, are also deleted. For more information, see Delete a service network in the Amazon VPC Lattice User Guide. Success means AWS accepted the request. */
      deleteServiceNetwork: bindOperation(deleteServiceNetworkOperation()),
      /** Deletes the association between a service network and a resource configuration. */
      deleteServiceNetworkResourceAssociation: bindOperation(
        deleteServiceNetworkResourceAssociationOperation(),
      ),
      /** Deletes the association between a service and a service network. This operation fails if an association is still in progress. */
      deleteServiceNetworkServiceAssociation: bindOperation(
        deleteServiceNetworkServiceAssociationOperation(),
      ),
      /** Disassociates the VPC from the service network. You can't disassociate the VPC if there is a create or update association in progress. */
      deleteServiceNetworkVpcAssociation: bindOperation(
        deleteServiceNetworkVpcAssociationOperation(),
      ),
      /** Deletes a target group. You can't delete a target group if it is used in a listener rule or if the target group creation is in progress. */
      deleteTargetGroup: bindOperation(deleteTargetGroupOperation()),
      /** Deregisters the specified targets from the specified target group. */
      deregisterTargets: bindOperation(deregisterTargetsOperation()),
      /** Retrieves information about the specified access log subscription. */
      getAccessLogSubscription: bindOperation(
        getAccessLogSubscriptionOperation(),
      ),
      /** Retrieves information about the auth policy for the specified service or service network. */
      getAuthPolicy: bindOperation(getAuthPolicyOperation()),
      /** Retrieves information about a domain verification.ß */
      getDomainVerification: bindOperation(getDomainVerificationOperation()),
      /** Retrieves information about the specified listener for the specified service. */
      getListener: bindOperation(getListenerOperation()),
      /** Retrieves information about the specified resource configuration. */
      getResourceConfiguration: bindOperation(
        getResourceConfigurationOperation(),
      ),
      /** Retrieves information about the specified resource gateway. */
      getResourceGateway: bindOperation(getResourceGatewayOperation()),
      /** Retrieves information about the specified resource policy. The resource policy is an IAM policy created on behalf of the resource owner when they share a resource. */
      getResourcePolicy: bindOperation(getResourcePolicyOperation()),
      /** Retrieves information about the specified listener rules. You can also retrieve information about the default listener rule. For more information, see Listener rules in the Amazon VPC Lattice User Guide. */
      getRule: bindOperation(getRuleOperation()),
      /** Retrieves information about the specified service. */
      getService: bindOperation(getServiceOperation()),
      /** Retrieves information about the specified service network. */
      getServiceNetwork: bindOperation(getServiceNetworkOperation()),
      /** Retrieves information about the specified association between a service network and a resource configuration. */
      getServiceNetworkResourceAssociation: bindOperation(
        getServiceNetworkResourceAssociationOperation(),
      ),
      /** Retrieves information about the specified association between a service network and a service. */
      getServiceNetworkServiceAssociation: bindOperation(
        getServiceNetworkServiceAssociationOperation(),
      ),
      /** Retrieves information about the specified association between a service network and a VPC. */
      getServiceNetworkVpcAssociation: bindOperation(
        getServiceNetworkVpcAssociationOperation(),
      ),
      /** Retrieves information about the specified target group. */
      getTargetGroup: bindOperation(getTargetGroupOperation()),
      /** Lists the access log subscriptions for the specified service network or service. This call returns one page. Use listAccessLogSubscriptionsPages to read subsequent pages. */
      listAccessLogSubscriptions: bindOperation(
        listAccessLogSubscriptionsOperationDefinition,
      ),
      /** Lists the domain verifications. This call returns one page. Use listDomainVerificationsPages to read subsequent pages. */
      listDomainVerifications: bindOperation(
        listDomainVerificationsOperationDefinition,
      ),
      /** Lists the listeners for the specified service. This call returns one page. Use listListenersPages to read subsequent pages. */
      listListeners: bindOperation(listListenersOperationDefinition),
      /** Lists the resource configurations owned by or shared with this account. This call returns one page. Use listResourceConfigurationsPages to read subsequent pages. */
      listResourceConfigurations: bindOperation(
        listResourceConfigurationsOperationDefinition,
      ),
      /** Lists the associations for the specified VPC endpoint. This call returns one page. Use listResourceEndpointAssociationsPages to read subsequent pages. */
      listResourceEndpointAssociations: bindOperation(
        listResourceEndpointAssociationsOperationDefinition,
      ),
      /** Lists the resource gateways that you own or that were shared with you. This call returns one page. Use listResourceGatewaysPages to read subsequent pages. */
      listResourceGateways: bindOperation(
        listResourceGatewaysOperationDefinition,
      ),
      /** Lists the rules for the specified listener. This call returns one page. Use listRulesPages to read subsequent pages. */
      listRules: bindOperation(listRulesOperationDefinition),
      /** Lists the associations between a service network and a resource configuration. This call returns one page. Use listServiceNetworkResourceAssociationsPages to read subsequent pages. */
      listServiceNetworkResourceAssociations: bindOperation(
        listServiceNetworkResourceAssociationsOperationDefinition,
      ),
      /** Lists the associations between a service network and a service. You can filter the list either by service or service network. You must provide either the service network identifier or the service identifier. This call returns one page. Use listServiceNetworkServiceAssociationsPages to read subsequent pages. */
      listServiceNetworkServiceAssociations: bindOperation(
        listServiceNetworkServiceAssociationsOperationDefinition,
      ),
      /** Lists the associations between a service network and a VPC. You can filter the list either by VPC or service network. You must provide either the ID of the service network identifier or the ID of the VPC. This call returns one page. Use listServiceNetworkVpcAssociationsPages to read subsequent pages. */
      listServiceNetworkVpcAssociations: bindOperation(
        listServiceNetworkVpcAssociationsOperationDefinition,
      ),
      /** Lists the associations between a service network and a VPC endpoint. This call returns one page. Use listServiceNetworkVpcEndpointAssociationsPages to read subsequent pages. */
      listServiceNetworkVpcEndpointAssociations: bindOperation(
        listServiceNetworkVpcEndpointAssociationsOperationDefinition,
      ),
      /** Lists the service networks owned by or shared with this account. The account ID in the ARN shows which account owns the service network. This call returns one page. Use listServiceNetworksPages to read subsequent pages. */
      listServiceNetworks: bindOperation(
        listServiceNetworksOperationDefinition,
      ),
      /** Lists the services owned by the caller account or shared with the caller account. This call returns one page. Use listServicesPages to read subsequent pages. */
      listServices: bindOperation(listServicesOperationDefinition),
      /** Lists the tags for the specified resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists your target groups. You can narrow your search by using the filters below in your request. This call returns one page. Use listTargetGroupsPages to read subsequent pages. */
      listTargetGroups: bindOperation(listTargetGroupsOperationDefinition),
      /** Lists the targets for the target group. By default, all targets are included. You can use this API to check the health status of targets. You can also ﬁlter the results by target. This call returns one page. Use listTargetsPages to read subsequent pages. */
      listTargets: bindOperation(listTargetsOperationDefinition),
      /** Creates or updates the auth policy. The policy string in JSON must not contain newlines or blank lines. */
      putAuthPolicy: bindOperation(putAuthPolicyOperation()),
      /** Attaches a resource-based permission policy to a service or service network. The policy must contain the same actions and condition statements as the Amazon Web Services Resource Access Manager permission for sharing services and service networks. Success means AWS accepted the request. */
      putResourcePolicy: bindOperation(putResourcePolicyOperation()),
      /** Registers the targets with the target group. If it's a Lambda target, you can only have one target in a target group. */
      registerTargets: bindOperation(registerTargetsOperation()),
      /** Starts the domain verification process for a custom domain name. */
      startDomainVerification: bindOperation(
        startDomainVerificationOperation(),
      ),
      /** Adds the specified tags to the specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the specified access log subscription. */
      updateAccessLogSubscription: bindOperation(
        updateAccessLogSubscriptionOperation(),
      ),
      /** Updates the specified listener for the specified service. */
      updateListener: bindOperation(updateListenerOperation()),
      /** Updates the specified resource configuration. */
      updateResourceConfiguration: bindOperation(
        updateResourceConfigurationOperation(),
      ),
      /** Updates the specified resource gateway. */
      updateResourceGateway: bindOperation(updateResourceGatewayOperation()),
      /** Updates a specified rule for the listener. You can't modify a default listener rule. To modify a default listener rule, use UpdateListener. */
      updateRule: bindOperation(updateRuleOperation()),
      /** Updates the specified service. */
      updateService: bindOperation(updateServiceOperation()),
      /** Updates the specified service network. */
      updateServiceNetwork: bindOperation(updateServiceNetworkOperation()),
      /** Updates the service network and VPC association. If you add a security group to the service network and VPC association, the association must continue to have at least one security group. You can add or edit security groups at any time. However, to remove all security groups, you must first delete the association and then recreate it without security groups. */
      updateServiceNetworkVpcAssociation: bindOperation(
        updateServiceNetworkVpcAssociationOperation(),
      ),
      /** Updates the specified target group. */
      updateTargetGroup: bindOperation(updateTargetGroupOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccessLogSubscriptionsPages: bindOperationPages(
        listAccessLogSubscriptionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDomainVerificationsPages: bindOperationPages(
        listDomainVerificationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listListenersPages: bindOperationPages(listListenersOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourceConfigurationsPages: bindOperationPages(
        listResourceConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourceEndpointAssociationsPages: bindOperationPages(
        listResourceEndpointAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourceGatewaysPages: bindOperationPages(
        listResourceGatewaysOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRulesPages: bindOperationPages(listRulesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServiceNetworkResourceAssociationsPages: bindOperationPages(
        listServiceNetworkResourceAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServiceNetworkServiceAssociationsPages: bindOperationPages(
        listServiceNetworkServiceAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServiceNetworkVpcAssociationsPages: bindOperationPages(
        listServiceNetworkVpcAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServiceNetworkVpcEndpointAssociationsPages: bindOperationPages(
        listServiceNetworkVpcEndpointAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServiceNetworksPages: bindOperationPages(
        listServiceNetworksOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServicesPages: bindOperationPages(listServicesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTargetGroupsPages: bindOperationPages(
        listTargetGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTargetsPages: bindOperationPages(listTargetsOperationDefinition),
    };
  },
);
