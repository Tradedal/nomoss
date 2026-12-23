import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  BatchUpdateRuleRequest,
  BatchUpdateRuleResponseContent,
  ConflictException,
  CreateAccessLogSubscriptionRequest,
  CreateAccessLogSubscriptionResponseContent,
  CreateListenerRequest,
  CreateListenerResponseContent,
  CreateResourceConfigurationRequest,
  CreateResourceConfigurationResponseContent,
  CreateResourceGatewayRequest,
  CreateResourceGatewayResponseContent,
  CreateRuleRequest,
  CreateRuleResponseContent,
  CreateServiceNetworkRequest,
  CreateServiceNetworkResourceAssociationRequest,
  CreateServiceNetworkResourceAssociationResponseContent,
  CreateServiceNetworkResponseContent,
  CreateServiceNetworkServiceAssociationRequest,
  CreateServiceNetworkServiceAssociationResponseContent,
  CreateServiceNetworkVpcAssociationRequest,
  CreateServiceNetworkVpcAssociationResponseContent,
  CreateServiceRequest,
  CreateServiceResponseContent,
  CreateTargetGroupRequest,
  CreateTargetGroupResponseContent,
  DeleteAccessLogSubscriptionRequest,
  DeleteAuthPolicyRequest,
  DeleteDomainVerificationRequest,
  DeleteListenerRequest,
  DeleteResourceConfigurationRequest,
  DeleteResourceEndpointAssociationRequest,
  DeleteResourceEndpointAssociationResponseContent,
  DeleteResourceGatewayRequest,
  DeleteResourceGatewayResponseContent,
  DeleteResourcePolicyRequest,
  DeleteRuleRequest,
  DeleteServiceNetworkRequest,
  DeleteServiceNetworkResourceAssociationRequest,
  DeleteServiceNetworkResourceAssociationResponseContent,
  DeleteServiceNetworkServiceAssociationRequest,
  DeleteServiceNetworkServiceAssociationResponseContent,
  DeleteServiceNetworkVpcAssociationRequest,
  DeleteServiceNetworkVpcAssociationResponseContent,
  DeleteServiceRequest,
  DeleteServiceResponseContent,
  DeleteTargetGroupRequest,
  DeleteTargetGroupResponseContent,
  DeregisterTargetsRequest,
  DeregisterTargetsResponseContent,
  GetAccessLogSubscriptionRequest,
  GetAccessLogSubscriptionResponseContent,
  GetAuthPolicyRequest,
  GetAuthPolicyResponseContent,
  GetDomainVerificationRequest,
  GetDomainVerificationResponseContent,
  GetListenerRequest,
  GetListenerResponseContent,
  GetResourceConfigurationRequest,
  GetResourceConfigurationResponseContent,
  GetResourceGatewayRequest,
  GetResourceGatewayResponseContent,
  GetResourcePolicyRequest,
  GetResourcePolicyResponseContent,
  GetRuleRequest,
  GetRuleResponseContent,
  GetServiceNetworkRequest,
  GetServiceNetworkResourceAssociationRequest,
  GetServiceNetworkResourceAssociationResponseContent,
  GetServiceNetworkResponseContent,
  GetServiceNetworkServiceAssociationRequest,
  GetServiceNetworkServiceAssociationResponseContent,
  GetServiceNetworkVpcAssociationRequest,
  GetServiceNetworkVpcAssociationResponseContent,
  GetServiceRequest,
  GetServiceResponseContent,
  GetTargetGroupRequest,
  GetTargetGroupResponseContent,
  InternalServerException,
  ListAccessLogSubscriptionsRequest,
  ListAccessLogSubscriptionsResponseContent,
  ListDomainVerificationsRequest,
  ListDomainVerificationsResponseContent,
  ListListenersRequest,
  ListListenersResponseContent,
  ListResourceConfigurationsRequest,
  ListResourceConfigurationsResponseContent,
  ListResourceEndpointAssociationsRequest,
  ListResourceEndpointAssociationsResponseContent,
  ListResourceGatewaysRequest,
  ListResourceGatewaysResponseContent,
  ListRulesRequest,
  ListRulesResponseContent,
  ListServiceNetworkResourceAssociationsRequest,
  ListServiceNetworkResourceAssociationsResponseContent,
  ListServiceNetworkServiceAssociationsRequest,
  ListServiceNetworkServiceAssociationsResponseContent,
  ListServiceNetworksRequest,
  ListServiceNetworksResponseContent,
  ListServiceNetworkVpcAssociationsRequest,
  ListServiceNetworkVpcAssociationsResponseContent,
  ListServiceNetworkVpcEndpointAssociationsRequest,
  ListServiceNetworkVpcEndpointAssociationsResponseContent,
  ListServicesRequest,
  ListServicesResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListTargetGroupsRequest,
  ListTargetGroupsResponseContent,
  ListTargetsRequest,
  ListTargetsResponseContent,
  PutAuthPolicyRequest,
  PutAuthPolicyResponseContent,
  PutResourcePolicyRequest,
  RegisterTargetsRequest,
  RegisterTargetsResponseContent,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  StartDomainVerificationRequest,
  StartDomainVerificationResponseContent,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateAccessLogSubscriptionRequest,
  UpdateAccessLogSubscriptionResponseContent,
  UpdateListenerRequest,
  UpdateListenerResponseContent,
  UpdateResourceConfigurationRequest,
  UpdateResourceConfigurationResponseContent,
  UpdateResourceGatewayRequest,
  UpdateResourceGatewayResponseContent,
  UpdateRuleRequest,
  UpdateRuleResponseContent,
  UpdateServiceNetworkRequest,
  UpdateServiceNetworkResponseContent,
  UpdateServiceNetworkVpcAssociationRequest,
  UpdateServiceNetworkVpcAssociationResponseContent,
  UpdateServiceRequest,
  UpdateServiceResponseContent,
  UpdateTargetGroupRequest,
  UpdateTargetGroupResponseContent,
  ValidationException,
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
  schema: AccessDeniedException,
};

const vpcLatticeErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const vpcLatticeErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const vpcLatticeErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const vpcLatticeErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const vpcLatticeErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const vpcLatticeErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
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
      params: BatchUpdateRuleRequest.mapFields(
        pick(["listenerIdentifier", "serviceIdentifier"]),
      ),
      payload: BatchUpdateRuleRequest.mapFields(pick(["rules"])),
    },
    input: BatchUpdateRuleRequest,
    output: BatchUpdateRuleResponseContent,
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
      payload: CreateAccessLogSubscriptionRequest.mapFields(
        pick([
          "resourceIdentifier",
          "destinationArn",
          "clientToken",
          "serviceNetworkLogType",
          "tags",
        ]),
      ),
    },
    input: CreateAccessLogSubscriptionRequest,
    output: CreateAccessLogSubscriptionResponseContent,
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
      params: CreateListenerRequest.mapFields(pick(["serviceIdentifier"])),
      payload: CreateListenerRequest.mapFields(
        pick([
          "protocol",
          "defaultAction",
          "port",
          "clientToken",
          "name",
          "tags",
        ]),
      ),
    },
    input: CreateListenerRequest,
    output: CreateListenerResponseContent,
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
      payload: CreateResourceConfigurationRequest.mapFields(
        pick([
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
    input: CreateResourceConfigurationRequest,
    output: CreateResourceConfigurationResponseContent,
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
      payload: CreateResourceGatewayRequest.mapFields(
        pick([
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
    input: CreateResourceGatewayRequest,
    output: CreateResourceGatewayResponseContent,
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
      params: CreateRuleRequest.mapFields(
        pick(["listenerIdentifier", "serviceIdentifier"]),
      ),
      payload: CreateRuleRequest.mapFields(
        pick(["clientToken", "name", "match", "action", "priority", "tags"]),
      ),
    },
    input: CreateRuleRequest,
    output: CreateRuleResponseContent,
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
      payload: CreateServiceRequest.mapFields(
        pick([
          "customDomainName",
          "certificateArn",
          "clientToken",
          "name",
          "idleTimeoutSeconds",
          "maxRequestDurationSeconds",
          "authType",
          "tags",
        ]),
      ),
    },
    input: CreateServiceRequest,
    output: CreateServiceResponseContent,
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
      payload: CreateServiceNetworkRequest.mapFields(
        pick(["sharingConfig", "clientToken", "name", "authType", "tags"]),
      ),
    },
    input: CreateServiceNetworkRequest,
    output: CreateServiceNetworkResponseContent,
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
      payload: CreateServiceNetworkResourceAssociationRequest.mapFields(
        pick([
          "clientToken",
          "serviceNetworkIdentifier",
          "resourceConfigurationIdentifier",
          "privateDnsEnabled",
          "tags",
        ]),
      ),
    },
    input: CreateServiceNetworkResourceAssociationRequest,
    output: CreateServiceNetworkResourceAssociationResponseContent,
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
      payload: CreateServiceNetworkServiceAssociationRequest.mapFields(
        pick([
          "clientToken",
          "serviceNetworkIdentifier",
          "serviceIdentifier",
          "tags",
        ]),
      ),
    },
    input: CreateServiceNetworkServiceAssociationRequest,
    output: CreateServiceNetworkServiceAssociationResponseContent,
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
      payload: CreateServiceNetworkVpcAssociationRequest.mapFields(
        pick([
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
    input: CreateServiceNetworkVpcAssociationRequest,
    output: CreateServiceNetworkVpcAssociationResponseContent,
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
      payload: CreateTargetGroupRequest.mapFields(
        pick(["clientToken", "name", "type", "config", "tags"]),
      ),
    },
    input: CreateTargetGroupRequest,
    output: CreateTargetGroupResponseContent,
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
      params: DeleteAccessLogSubscriptionRequest.mapFields(
        pick(["accessLogSubscriptionIdentifier"]),
      ),
    },
    input: DeleteAccessLogSubscriptionRequest,
    output: Empty(204),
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
      params: DeleteAuthPolicyRequest.mapFields(pick(["resourceIdentifier"])),
    },
    input: DeleteAuthPolicyRequest,
    output: Empty(204),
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
      params: DeleteDomainVerificationRequest.mapFields(
        pick(["domainVerificationIdentifier"]),
      ),
    },
    input: DeleteDomainVerificationRequest,
    output: Empty(200),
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
      params: DeleteListenerRequest.mapFields(
        pick(["listenerIdentifier", "serviceIdentifier"]),
      ),
    },
    input: DeleteListenerRequest,
    output: Empty(204),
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
      params: DeleteResourceConfigurationRequest.mapFields(
        pick(["resourceConfigurationIdentifier"]),
      ),
    },
    input: DeleteResourceConfigurationRequest,
    output: Empty(204),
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
      params: DeleteResourceEndpointAssociationRequest.mapFields(
        pick(["resourceEndpointAssociationIdentifier"]),
      ),
    },
    input: DeleteResourceEndpointAssociationRequest,
    output: DeleteResourceEndpointAssociationResponseContent,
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
      params: DeleteResourceGatewayRequest.mapFields(
        pick(["resourceGatewayIdentifier"]),
      ),
    },
    input: DeleteResourceGatewayRequest,
    output: DeleteResourceGatewayResponseContent,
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
      params: DeleteResourcePolicyRequest.mapFields(pick(["resourceArn"])),
    },
    input: DeleteResourcePolicyRequest,
    output: Empty(204),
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
      params: DeleteRuleRequest.mapFields(
        pick(["listenerIdentifier", "ruleIdentifier", "serviceIdentifier"]),
      ),
    },
    input: DeleteRuleRequest,
    output: Empty(204),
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
      params: DeleteServiceRequest.mapFields(pick(["serviceIdentifier"])),
    },
    input: DeleteServiceRequest,
    output: DeleteServiceResponseContent,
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
      params: DeleteServiceNetworkRequest.mapFields(
        pick(["serviceNetworkIdentifier"]),
      ),
    },
    input: DeleteServiceNetworkRequest,
    output: Empty(204),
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
      params: DeleteServiceNetworkResourceAssociationRequest.mapFields(
        pick(["serviceNetworkResourceAssociationIdentifier"]),
      ),
    },
    input: DeleteServiceNetworkResourceAssociationRequest,
    output: DeleteServiceNetworkResourceAssociationResponseContent,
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
      params: DeleteServiceNetworkServiceAssociationRequest.mapFields(
        pick(["serviceNetworkServiceAssociationIdentifier"]),
      ),
    },
    input: DeleteServiceNetworkServiceAssociationRequest,
    output: DeleteServiceNetworkServiceAssociationResponseContent,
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
      params: DeleteServiceNetworkVpcAssociationRequest.mapFields(
        pick(["serviceNetworkVpcAssociationIdentifier"]),
      ),
    },
    input: DeleteServiceNetworkVpcAssociationRequest,
    output: DeleteServiceNetworkVpcAssociationResponseContent,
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
      params: DeleteTargetGroupRequest.mapFields(
        pick(["targetGroupIdentifier"]),
      ),
    },
    input: DeleteTargetGroupRequest,
    output: DeleteTargetGroupResponseContent,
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
      params: DeregisterTargetsRequest.mapFields(
        pick(["targetGroupIdentifier"]),
      ),
      payload: DeregisterTargetsRequest.mapFields(pick(["targets"])),
    },
    input: DeregisterTargetsRequest,
    output: DeregisterTargetsResponseContent,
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
      params: GetAccessLogSubscriptionRequest.mapFields(
        pick(["accessLogSubscriptionIdentifier"]),
      ),
    },
    input: GetAccessLogSubscriptionRequest,
    output: GetAccessLogSubscriptionResponseContent,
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
      params: GetAuthPolicyRequest.mapFields(pick(["resourceIdentifier"])),
    },
    input: GetAuthPolicyRequest,
    output: GetAuthPolicyResponseContent,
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
      params: GetDomainVerificationRequest.mapFields(
        pick(["domainVerificationIdentifier"]),
      ),
    },
    input: GetDomainVerificationRequest,
    output: GetDomainVerificationResponseContent,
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
      params: GetListenerRequest.mapFields(
        pick(["listenerIdentifier", "serviceIdentifier"]),
      ),
    },
    input: GetListenerRequest,
    output: GetListenerResponseContent,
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
      params: GetResourceConfigurationRequest.mapFields(
        pick(["resourceConfigurationIdentifier"]),
      ),
    },
    input: GetResourceConfigurationRequest,
    output: GetResourceConfigurationResponseContent,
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
      params: GetResourceGatewayRequest.mapFields(
        pick(["resourceGatewayIdentifier"]),
      ),
    },
    input: GetResourceGatewayRequest,
    output: GetResourceGatewayResponseContent,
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
      params: GetResourcePolicyRequest.mapFields(pick(["resourceArn"])),
    },
    input: GetResourcePolicyRequest,
    output: GetResourcePolicyResponseContent,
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
      params: GetRuleRequest.mapFields(
        pick(["listenerIdentifier", "ruleIdentifier", "serviceIdentifier"]),
      ),
    },
    input: GetRuleRequest,
    output: GetRuleResponseContent,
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
      params: GetServiceRequest.mapFields(pick(["serviceIdentifier"])),
    },
    input: GetServiceRequest,
    output: GetServiceResponseContent,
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
      params: GetServiceNetworkRequest.mapFields(
        pick(["serviceNetworkIdentifier"]),
      ),
    },
    input: GetServiceNetworkRequest,
    output: GetServiceNetworkResponseContent,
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
      params: GetServiceNetworkResourceAssociationRequest.mapFields(
        pick(["serviceNetworkResourceAssociationIdentifier"]),
      ),
    },
    input: GetServiceNetworkResourceAssociationRequest,
    output: GetServiceNetworkResourceAssociationResponseContent,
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
      params: GetServiceNetworkServiceAssociationRequest.mapFields(
        pick(["serviceNetworkServiceAssociationIdentifier"]),
      ),
    },
    input: GetServiceNetworkServiceAssociationRequest,
    output: GetServiceNetworkServiceAssociationResponseContent,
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
      params: GetServiceNetworkVpcAssociationRequest.mapFields(
        pick(["serviceNetworkVpcAssociationIdentifier"]),
      ),
    },
    input: GetServiceNetworkVpcAssociationRequest,
    output: GetServiceNetworkVpcAssociationResponseContent,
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
      params: GetTargetGroupRequest.mapFields(pick(["targetGroupIdentifier"])),
    },
    input: GetTargetGroupRequest,
    output: GetTargetGroupResponseContent,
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
      query: ListAccessLogSubscriptionsRequest.mapFields(
        pick(["resourceIdentifier", "maxResults", "nextToken"]),
      ),
    },
    input: ListAccessLogSubscriptionsRequest,
    output: ListAccessLogSubscriptionsResponseContent,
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
      query: ListDomainVerificationsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListDomainVerificationsRequest,
    output: ListDomainVerificationsResponseContent,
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
      params: ListListenersRequest.mapFields(pick(["serviceIdentifier"])),
      query: ListListenersRequest.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListListenersRequest,
    output: ListListenersResponseContent,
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
      query: ListResourceConfigurationsRequest.mapFields(
        pick([
          "domainVerificationIdentifier",
          "resourceConfigurationGroupIdentifier",
          "maxResults",
          "nextToken",
          "resourceGatewayIdentifier",
        ]),
      ),
    },
    input: ListResourceConfigurationsRequest,
    output: ListResourceConfigurationsResponseContent,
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
      query: ListResourceEndpointAssociationsRequest.mapFields(
        pick([
          "vpcEndpointOwner",
          "resourceEndpointAssociationIdentifier",
          "maxResults",
          "nextToken",
          "resourceConfigurationIdentifier",
          "vpcEndpointId",
        ]),
      ),
    },
    input: ListResourceEndpointAssociationsRequest,
    output: ListResourceEndpointAssociationsResponseContent,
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
      query: ListResourceGatewaysRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListResourceGatewaysRequest,
    output: ListResourceGatewaysResponseContent,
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
      params: ListRulesRequest.mapFields(
        pick(["listenerIdentifier", "serviceIdentifier"]),
      ),
      query: ListRulesRequest.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListRulesRequest,
    output: ListRulesResponseContent,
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
      query: ListServiceNetworkResourceAssociationsRequest.mapFields(
        pick([
          "includeChildren",
          "maxResults",
          "nextToken",
          "serviceNetworkIdentifier",
          "resourceConfigurationIdentifier",
        ]),
      ),
    },
    input: ListServiceNetworkResourceAssociationsRequest,
    output: ListServiceNetworkResourceAssociationsResponseContent,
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
      query: ListServiceNetworkServiceAssociationsRequest.mapFields(
        pick([
          "maxResults",
          "nextToken",
          "serviceNetworkIdentifier",
          "serviceIdentifier",
        ]),
      ),
    },
    input: ListServiceNetworkServiceAssociationsRequest,
    output: ListServiceNetworkServiceAssociationsResponseContent,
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
      query: ListServiceNetworkVpcAssociationsRequest.mapFields(
        pick([
          "maxResults",
          "nextToken",
          "serviceNetworkIdentifier",
          "vpcIdentifier",
        ]),
      ),
    },
    input: ListServiceNetworkVpcAssociationsRequest,
    output: ListServiceNetworkVpcAssociationsResponseContent,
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
      query: ListServiceNetworkVpcEndpointAssociationsRequest.mapFields(
        pick(["maxResults", "nextToken", "serviceNetworkIdentifier"]),
      ),
    },
    input: ListServiceNetworkVpcEndpointAssociationsRequest,
    output: ListServiceNetworkVpcEndpointAssociationsResponseContent,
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
      query: ListServiceNetworksRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListServiceNetworksRequest,
    output: ListServiceNetworksResponseContent,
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
      query: ListServicesRequest.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListServicesRequest,
    output: ListServicesResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      query: ListTargetGroupsRequest.mapFields(
        pick(["maxResults", "nextToken", "vpcIdentifier", "targetGroupType"]),
      ),
    },
    input: ListTargetGroupsRequest,
    output: ListTargetGroupsResponseContent,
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
      params: ListTargetsRequest.mapFields(pick(["targetGroupIdentifier"])),
      query: ListTargetsRequest.mapFields(pick(["maxResults", "nextToken"])),
      payload: ListTargetsRequest.mapFields(pick(["targets"])),
    },
    input: ListTargetsRequest,
    output: ListTargetsResponseContent,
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
      params: PutAuthPolicyRequest.mapFields(pick(["resourceIdentifier"])),
      payload: PutAuthPolicyRequest.mapFields(pick(["policy"])),
    },
    input: PutAuthPolicyRequest,
    output: PutAuthPolicyResponseContent,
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
      params: PutResourcePolicyRequest.mapFields(pick(["resourceArn"])),
      payload: PutResourcePolicyRequest.mapFields(pick(["policy"])),
    },
    input: PutResourcePolicyRequest,
    output: Empty(200),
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
      params: RegisterTargetsRequest.mapFields(pick(["targetGroupIdentifier"])),
      payload: RegisterTargetsRequest.mapFields(pick(["targets"])),
    },
    input: RegisterTargetsRequest,
    output: RegisterTargetsResponseContent,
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
      payload: StartDomainVerificationRequest.mapFields(
        pick(["clientToken", "domainName", "tags"]),
      ),
    },
    input: StartDomainVerificationRequest,
    output: StartDomainVerificationResponseContent,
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
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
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
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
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
      params: UpdateAccessLogSubscriptionRequest.mapFields(
        pick(["accessLogSubscriptionIdentifier"]),
      ),
      payload: UpdateAccessLogSubscriptionRequest.mapFields(
        pick(["destinationArn"]),
      ),
    },
    input: UpdateAccessLogSubscriptionRequest,
    output: UpdateAccessLogSubscriptionResponseContent,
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
      params: UpdateListenerRequest.mapFields(
        pick(["listenerIdentifier", "serviceIdentifier"]),
      ),
      payload: UpdateListenerRequest.mapFields(pick(["defaultAction"])),
    },
    input: UpdateListenerRequest,
    output: UpdateListenerResponseContent,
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
      params: UpdateResourceConfigurationRequest.mapFields(
        pick(["resourceConfigurationIdentifier"]),
      ),
      payload: UpdateResourceConfigurationRequest.mapFields(
        pick([
          "resourceConfigurationDefinition",
          "allowAssociationToShareableServiceNetwork",
          "portRanges",
        ]),
      ),
    },
    input: UpdateResourceConfigurationRequest,
    output: UpdateResourceConfigurationResponseContent,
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

const updateResourceGatewayOperation = () =>
  ({
    name: "UpdateResourceGateway",
    method: "PATCH",
    path: "/resourcegateways/:resourceGatewayIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateResourceGatewayRequest.mapFields(
        pick(["resourceGatewayIdentifier"]),
      ),
      payload: UpdateResourceGatewayRequest.mapFields(
        pick(["resourceConfigDnsResolution", "securityGroupIds"]),
      ),
    },
    input: UpdateResourceGatewayRequest,
    output: UpdateResourceGatewayResponseContent,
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
      params: UpdateRuleRequest.mapFields(
        pick(["listenerIdentifier", "ruleIdentifier", "serviceIdentifier"]),
      ),
      payload: UpdateRuleRequest.mapFields(
        pick(["match", "action", "priority"]),
      ),
    },
    input: UpdateRuleRequest,
    output: UpdateRuleResponseContent,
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
      params: UpdateServiceRequest.mapFields(pick(["serviceIdentifier"])),
      payload: UpdateServiceRequest.mapFields(
        pick([
          "certificateArn",
          "idleTimeoutSeconds",
          "maxRequestDurationSeconds",
          "authType",
        ]),
      ),
    },
    input: UpdateServiceRequest,
    output: UpdateServiceResponseContent,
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
      params: UpdateServiceNetworkRequest.mapFields(
        pick(["serviceNetworkIdentifier"]),
      ),
      payload: UpdateServiceNetworkRequest.mapFields(pick(["authType"])),
    },
    input: UpdateServiceNetworkRequest,
    output: UpdateServiceNetworkResponseContent,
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
      params: UpdateServiceNetworkVpcAssociationRequest.mapFields(
        pick(["serviceNetworkVpcAssociationIdentifier"]),
      ),
      payload: UpdateServiceNetworkVpcAssociationRequest.mapFields(
        pick(["securityGroupIds", "dnsOptions", "privateDnsEnabled"]),
      ),
    },
    input: UpdateServiceNetworkVpcAssociationRequest,
    output: UpdateServiceNetworkVpcAssociationResponseContent,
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
      params: UpdateTargetGroupRequest.mapFields(
        pick(["targetGroupIdentifier"]),
      ),
      payload: UpdateTargetGroupRequest.mapFields(pick(["healthCheck"])),
    },
    input: UpdateTargetGroupRequest,
    output: UpdateTargetGroupResponseContent,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(batchUpdateRuleOperation()),
  );

/** Enables access logs to be sent to Amazon CloudWatch, Amazon S3, and Amazon Kinesis Data Firehose. The service network owner can use the access logs to audit the services in the network. The service network owner can only see access logs from clients and services that are associated with their service network. Access log entries represent traffic originated from VPCs associated with that network. For more information, see Access logs in the Amazon VPC Lattice User Guide. */
export const makeCreateAccessLogSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      createAccessLogSubscriptionOperation(),
    ),
  );

/** Creates a listener for a service. Before you start using your Amazon VPC Lattice service, you must add one or more listeners. A listener is a process that checks for connection requests to your services. For more information, see Listeners in the Amazon VPC Lattice User Guide. */
export const makeCreateListener = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(createListenerOperation()),
  );

/** Creates a resource configuration. A resource configuration defines a specific resource. You can associate a resource configuration with a service network or a VPC endpoint. */
export const makeCreateResourceConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      createResourceConfigurationOperation(),
    ),
  );

/** A resource gateway is a point of ingress into the VPC where a resource resides. It spans multiple Availability Zones. For your resource to be accessible from all Availability Zones, you should create your resource gateways to span as many Availability Zones as possible. A VPC can have multiple resource gateways. */
export const makeCreateResourceGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(createResourceGatewayOperation()),
  );

/** Creates a listener rule. Each listener has a default rule for checking connection requests, but you can define additional rules. Each rule consists of a priority, one or more actions, and one or more conditions. For more information, see Listener rules in the Amazon VPC Lattice User Guide. */
export const makeCreateRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(createRuleOperation()),
  );

/** Creates a service. A service is any software application that can run on instances containers, or serverless functions within an account or virtual private cloud (VPC). */
export const makeCreateService = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(createServiceOperation()),
  );

/** Creates a service network. A service network is a logical boundary for a collection of services. You can associate services and VPCs with a service network. */
export const makeCreateServiceNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(createServiceNetworkOperation()),
  );

/** Associates the specified service network with the specified resource configuration. This allows the resource configuration to receive connections through the service network, including through a service network VPC endpoint. */
export const makeCreateServiceNetworkResourceAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      createServiceNetworkResourceAssociationOperation(),
    ),
  );

/** Associates the specified service with the specified service network. For more information, see Manage service associations in the Amazon VPC Lattice User Guide. */
export const makeCreateServiceNetworkServiceAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      createServiceNetworkServiceAssociationOperation(),
    ),
  );

/** Associates a VPC with a service network. When you associate a VPC with the service network, it enables all the resources within that VPC to be clients and communicate with other services in the service network. For more information, see Manage VPC associations in the Amazon VPC Lattice User Guide. */
export const makeCreateServiceNetworkVpcAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      createServiceNetworkVpcAssociationOperation(),
    ),
  );

/** Creates a target group. A target group is a collection of targets, or compute resources, that run your application or service. A target group can only be used by a single service. */
export const makeCreateTargetGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(createTargetGroupOperation()),
  );

/** Deletes the specified access log subscription. Success means AWS accepted the request. */
export const makeDeleteAccessLogSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      deleteAccessLogSubscriptionOperation(),
    ),
  );

/** Deletes the specified auth policy. If an auth is set to AWS_IAM and the auth policy is deleted, all requests are denied. If you are trying to remove the auth policy completely, you must set the auth type to NONE. If auth is enabled on the resource, but no auth policy is set, all requests are denied. Success means AWS accepted the request. */
export const makeDeleteAuthPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(deleteAuthPolicyOperation()),
  );

/** Deletes the specified domain verification. Success means AWS accepted the request. */
export const makeDeleteDomainVerification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(deleteDomainVerificationOperation()),
  );

/** Deletes the specified listener. Success means AWS accepted the request. */
export const makeDeleteListener = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(deleteListenerOperation()),
  );

/** Deletes the specified resource configuration. Success means AWS accepted the request. */
export const makeDeleteResourceConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      deleteResourceConfigurationOperation(),
    ),
  );

/** Disassociates the resource configuration from the resource VPC endpoint. */
export const makeDeleteResourceEndpointAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      deleteResourceEndpointAssociationOperation(),
    ),
  );

/** Deletes the specified resource gateway. */
export const makeDeleteResourceGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(deleteResourceGatewayOperation()),
  );

/** Deletes the specified resource policy. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(deleteResourcePolicyOperation()),
  );

/** Deletes a listener rule. Each listener has a default rule for checking connection requests, but you can define additional rules. Each rule consists of a priority, one or more actions, and one or more conditions. You can delete additional listener rules, but you cannot delete the default rule. Success means AWS accepted the request. */
export const makeDeleteRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(deleteRuleOperation()),
  );

/** Deletes a service. A service can't be deleted if it's associated with a service network. If you delete a service, all resources related to the service, such as the resource policy, auth policy, listeners, listener rules, and access log subscriptions, are also deleted. For more information, see Delete a service in the Amazon VPC Lattice User Guide. */
export const makeDeleteService = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(deleteServiceOperation()),
  );

/** Deletes a service network. You can only delete the service network if there are no services, VPCs, resource configurations, or service network endpoints associated with it. Only the owner of a service network endpoint can remove it from the service network, by deleting the endpoint. If you delete a service network, all resources related to the service network, such as the resource policy, auth policy, and access log subscriptions, are also deleted. For more information, see Delete a service network in the Amazon VPC Lattice User Guide. Success means AWS accepted the request. */
export const makeDeleteServiceNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(deleteServiceNetworkOperation()),
  );

/** Deletes the association between a service network and a resource configuration. */
export const makeDeleteServiceNetworkResourceAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      deleteServiceNetworkResourceAssociationOperation(),
    ),
  );

/** Deletes the association between a service and a service network. This operation fails if an association is still in progress. */
export const makeDeleteServiceNetworkServiceAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      deleteServiceNetworkServiceAssociationOperation(),
    ),
  );

/** Disassociates the VPC from the service network. You can't disassociate the VPC if there is a create or update association in progress. */
export const makeDeleteServiceNetworkVpcAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      deleteServiceNetworkVpcAssociationOperation(),
    ),
  );

/** Deletes a target group. You can't delete a target group if it is used in a listener rule or if the target group creation is in progress. */
export const makeDeleteTargetGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(deleteTargetGroupOperation()),
  );

/** Deregisters the specified targets from the specified target group. */
export const makeDeregisterTargets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(deregisterTargetsOperation()),
  );

/** Retrieves information about the specified access log subscription. */
export const makeGetAccessLogSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(getAccessLogSubscriptionOperation()),
  );

/** Retrieves information about the auth policy for the specified service or service network. */
export const makeGetAuthPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(getAuthPolicyOperation()),
  );

/** Retrieves information about a domain verification.ß */
export const makeGetDomainVerification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(getDomainVerificationOperation()),
  );

/** Retrieves information about the specified listener for the specified service. */
export const makeGetListener = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(getListenerOperation()),
  );

/** Retrieves information about the specified resource configuration. */
export const makeGetResourceConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(getResourceConfigurationOperation()),
  );

/** Retrieves information about the specified resource gateway. */
export const makeGetResourceGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(getResourceGatewayOperation()),
  );

/** Retrieves information about the specified resource policy. The resource policy is an IAM policy created on behalf of the resource owner when they share a resource. */
export const makeGetResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(getResourcePolicyOperation()),
  );

/** Retrieves information about the specified listener rules. You can also retrieve information about the default listener rule. For more information, see Listener rules in the Amazon VPC Lattice User Guide. */
export const makeGetRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(getRuleOperation()),
  );

/** Retrieves information about the specified service. */
export const makeGetService = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(getServiceOperation()),
  );

/** Retrieves information about the specified service network. */
export const makeGetServiceNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(getServiceNetworkOperation()),
  );

/** Retrieves information about the specified association between a service network and a resource configuration. */
export const makeGetServiceNetworkResourceAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      getServiceNetworkResourceAssociationOperation(),
    ),
  );

/** Retrieves information about the specified association between a service network and a service. */
export const makeGetServiceNetworkServiceAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      getServiceNetworkServiceAssociationOperation(),
    ),
  );

/** Retrieves information about the specified association between a service network and a VPC. */
export const makeGetServiceNetworkVpcAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      getServiceNetworkVpcAssociationOperation(),
    ),
  );

/** Retrieves information about the specified target group. */
export const makeGetTargetGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(getTargetGroupOperation()),
  );

/** Lists the access log subscriptions for the specified service network or service. This call returns one page. Use listAccessLogSubscriptionsPages to read subsequent pages. */
export const makeListAccessLogSubscriptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(listAccessLogSubscriptionsOperation()),
  );

/** Lists the domain verifications. This call returns one page. Use listDomainVerificationsPages to read subsequent pages. */
export const makeListDomainVerifications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(listDomainVerificationsOperation()),
  );

/** Lists the listeners for the specified service. This call returns one page. Use listListenersPages to read subsequent pages. */
export const makeListListeners = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(listListenersOperation()),
  );

/** Lists the resource configurations owned by or shared with this account. This call returns one page. Use listResourceConfigurationsPages to read subsequent pages. */
export const makeListResourceConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(listResourceConfigurationsOperation()),
  );

/** Lists the associations for the specified VPC endpoint. This call returns one page. Use listResourceEndpointAssociationsPages to read subsequent pages. */
export const makeListResourceEndpointAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      listResourceEndpointAssociationsOperation(),
    ),
  );

/** Lists the resource gateways that you own or that were shared with you. This call returns one page. Use listResourceGatewaysPages to read subsequent pages. */
export const makeListResourceGateways = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(listResourceGatewaysOperation()),
  );

/** Lists the rules for the specified listener. This call returns one page. Use listRulesPages to read subsequent pages. */
export const makeListRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(listRulesOperation()),
  );

/** Lists the associations between a service network and a resource configuration. This call returns one page. Use listServiceNetworkResourceAssociationsPages to read subsequent pages. */
export const makeListServiceNetworkResourceAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      listServiceNetworkResourceAssociationsOperation(),
    ),
  );

/** Lists the associations between a service network and a service. You can filter the list either by service or service network. You must provide either the service network identifier or the service identifier. This call returns one page. Use listServiceNetworkServiceAssociationsPages to read subsequent pages. */
export const makeListServiceNetworkServiceAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      listServiceNetworkServiceAssociationsOperation(),
    ),
  );

/** Lists the associations between a service network and a VPC. You can filter the list either by VPC or service network. You must provide either the ID of the service network identifier or the ID of the VPC. This call returns one page. Use listServiceNetworkVpcAssociationsPages to read subsequent pages. */
export const makeListServiceNetworkVpcAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      listServiceNetworkVpcAssociationsOperation(),
    ),
  );

/** Lists the associations between a service network and a VPC endpoint. This call returns one page. Use listServiceNetworkVpcEndpointAssociationsPages to read subsequent pages. */
export const makeListServiceNetworkVpcEndpointAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      listServiceNetworkVpcEndpointAssociationsOperation(),
    ),
  );

/** Lists the service networks owned by or shared with this account. The account ID in the ARN shows which account owns the service network. This call returns one page. Use listServiceNetworksPages to read subsequent pages. */
export const makeListServiceNetworks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(listServiceNetworksOperation()),
  );

/** Lists the services owned by the caller account or shared with the caller account. This call returns one page. Use listServicesPages to read subsequent pages. */
export const makeListServices = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(listServicesOperation()),
  );

/** Lists the tags for the specified resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(listTagsForResourceOperation()),
  );

/** Lists your target groups. You can narrow your search by using the filters below in your request. This call returns one page. Use listTargetGroupsPages to read subsequent pages. */
export const makeListTargetGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(listTargetGroupsOperation()),
  );

/** Lists the targets for the target group. By default, all targets are included. You can use this API to check the health status of targets. You can also ﬁlter the results by target. This call returns one page. Use listTargetsPages to read subsequent pages. */
export const makeListTargets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(listTargetsOperation()),
  );

/** Creates or updates the auth policy. The policy string in JSON must not contain newlines or blank lines. */
export const makePutAuthPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(putAuthPolicyOperation()),
  );

/** Attaches a resource-based permission policy to a service or service network. The policy must contain the same actions and condition statements as the Amazon Web Services Resource Access Manager permission for sharing services and service networks. Success means AWS accepted the request. */
export const makePutResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(putResourcePolicyOperation()),
  );

/** Registers the targets with the target group. If it's a Lambda target, you can only have one target in a target group. */
export const makeRegisterTargets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(registerTargetsOperation()),
  );

/** Starts the domain verification process for a custom domain name. */
export const makeStartDomainVerification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(startDomainVerificationOperation()),
  );

/** Adds the specified tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(tagResourceOperation()),
  );

/** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(untagResourceOperation()),
  );

/** Updates the specified access log subscription. */
export const makeUpdateAccessLogSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      updateAccessLogSubscriptionOperation(),
    ),
  );

/** Updates the specified listener for the specified service. */
export const makeUpdateListener = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(updateListenerOperation()),
  );

/** Updates the specified resource configuration. */
export const makeUpdateResourceConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      updateResourceConfigurationOperation(),
    ),
  );

/** Updates the specified resource gateway. */
export const makeUpdateResourceGateway = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(updateResourceGatewayOperation()),
  );

/** Updates a specified rule for the listener. You can't modify a default listener rule. To modify a default listener rule, use UpdateListener. */
export const makeUpdateRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(updateRuleOperation()),
  );

/** Updates the specified service. */
export const makeUpdateService = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(updateServiceOperation()),
  );

/** Updates the specified service network. */
export const makeUpdateServiceNetwork = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(updateServiceNetworkOperation()),
  );

/** Updates the service network and VPC association. If you add a security group to the service network and VPC association, the association must continue to have at least one security group. You can add or edit security groups at any time. However, to remove all security groups, you must first delete the association and then recreate it without security groups. */
export const makeUpdateServiceNetworkVpcAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(
      updateServiceNetworkVpcAssociationOperation(),
    ),
  );

/** Updates the specified target group. */
export const makeUpdateTargetGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(vpcLatticeService)(updateTargetGroupOperation()),
  );

/** The makeVPCLatticeClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeVPCLatticeClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
  const listServiceNetworksOperationDefinition = listServiceNetworksOperation();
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
    /** Deletes a service network. You can only delete the service network if there are no services, VPCs, resource configurations, or service network endpoints associated with it. Only the owner of a service network endpoint can remove it from the service network, by deleting the endpoint. If you delete a service network, all resources related to the service network, such as the resource policy, auth policy, and access log subscriptions, are also deleted. For more information, see Delete a service network in the Amazon VPC Lattice User Guide. Success means AWS accepted the request. */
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
    listServiceNetworks: bindOperation(listServiceNetworksOperationDefinition),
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
    startDomainVerification: bindOperation(startDomainVerificationOperation()),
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
});
