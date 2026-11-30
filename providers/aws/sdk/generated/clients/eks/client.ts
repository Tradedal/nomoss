import { AwsClient } from "@nomoss/aws";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import {
  AccessDeniedException,
  ActivateCertificateAuthorityRequest,
  ActivateCertificateAuthorityResponseContent,
  AssociateAccessPolicyRequest,
  AssociateAccessPolicyResponseContent,
  AssociateEncryptionConfigRequest,
  AssociateEncryptionConfigResponseContent,
  AssociateIdentityProviderConfigRequest,
  AssociateIdentityProviderConfigResponseContent,
  BadRequestException,
  CancelUpdateRequest,
  CancelUpdateResponseContent,
  ClientException,
  CreateAccessEntryRequest,
  CreateAccessEntryResponseContent,
  CreateAddonRequest,
  CreateAddonResponseContent,
  CreateCapabilityRequest,
  CreateCapabilityResponseContent,
  CreateCertificateAuthorityRequest,
  CreateCertificateAuthorityResponseContent,
  CreateClusterRequest,
  CreateClusterResponseContent,
  CreateEksAnywhereSubscriptionRequest,
  CreateEksAnywhereSubscriptionResponseContent,
  CreateFargateProfileRequest,
  CreateFargateProfileResponseContent,
  CreateNodegroupRequest,
  CreateNodegroupResponseContent,
  CreatePodIdentityAssociationRequest,
  CreatePodIdentityAssociationResponseContent,
  DeleteAccessEntryRequest,
  DeleteAddonRequest,
  DeleteAddonResponseContent,
  DeleteCapabilityRequest,
  DeleteCapabilityResponseContent,
  DeleteCertificateAuthorityRequest,
  DeleteCertificateAuthorityResponseContent,
  DeleteClusterRequest,
  DeleteClusterResponseContent,
  DeleteEksAnywhereSubscriptionRequest,
  DeleteEksAnywhereSubscriptionResponseContent,
  DeleteFargateProfileRequest,
  DeleteFargateProfileResponseContent,
  DeleteNodegroupRequest,
  DeleteNodegroupResponseContent,
  DeletePodIdentityAssociationRequest,
  DeletePodIdentityAssociationResponseContent,
  DeregisterClusterRequest,
  DeregisterClusterResponseContent,
  DescribeAccessEntryRequest,
  DescribeAccessEntryResponseContent,
  DescribeAddonConfigurationRequest,
  DescribeAddonConfigurationResponseContent,
  DescribeAddonRequest,
  DescribeAddonResponseContent,
  DescribeAddonVersionsRequest,
  DescribeAddonVersionsResponseContent,
  DescribeCapabilityRequest,
  DescribeCapabilityResponseContent,
  DescribeCertificateAuthorityRequest,
  DescribeCertificateAuthorityResponseContent,
  DescribeClusterRequest,
  DescribeClusterResponseContent,
  DescribeClusterVersionsRequest,
  DescribeClusterVersionsResponseContent,
  DescribeEksAnywhereSubscriptionRequest,
  DescribeEksAnywhereSubscriptionResponseContent,
  DescribeFargateProfileRequest,
  DescribeFargateProfileResponseContent,
  DescribeIdentityProviderConfigRequest,
  DescribeIdentityProviderConfigResponseContent,
  DescribeInsightRequest,
  DescribeInsightResponseContent,
  DescribeInsightsRefreshRequest,
  DescribeInsightsRefreshResponseContent,
  DescribeNodegroupRequest,
  DescribeNodegroupResponseContent,
  DescribePodIdentityAssociationRequest,
  DescribePodIdentityAssociationResponseContent,
  DescribeUpdateRequest,
  DescribeUpdateResponseContent,
  DisassociateAccessPolicyRequest,
  DisassociateIdentityProviderConfigRequest,
  DisassociateIdentityProviderConfigResponseContent,
  InvalidParameterException,
  InvalidRequestException,
  InvalidStateException,
  ListAccessEntriesRequest,
  ListAccessEntriesResponseContent,
  ListAccessPoliciesRequest,
  ListAccessPoliciesResponseContent,
  ListAddonsRequest,
  ListAddonsResponseContent,
  ListAssociatedAccessPoliciesRequest,
  ListAssociatedAccessPoliciesResponseContent,
  ListCapabilitiesRequest,
  ListCapabilitiesResponseContent,
  ListCertificateAuthoritiesRequest,
  ListCertificateAuthoritiesResponseContent,
  ListClustersRequest,
  ListClustersResponseContent,
  ListEksAnywhereSubscriptionsRequest,
  ListEksAnywhereSubscriptionsResponseContent,
  ListFargateProfilesRequest,
  ListFargateProfilesResponseContent,
  ListIdentityProviderConfigsRequest,
  ListIdentityProviderConfigsResponseContent,
  ListInsightsRequest,
  ListInsightsResponseContent,
  ListNodegroupsRequest,
  ListNodegroupsResponseContent,
  ListPodIdentityAssociationsRequest,
  ListPodIdentityAssociationsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListUpdatesRequest,
  ListUpdatesResponseContent,
  NotFoundException,
  RegisterClusterRequest,
  RegisterClusterResponseContent,
  ResourceInUseException,
  ResourceLimitExceededException,
  ResourceNotFoundException,
  ResourcePropagationDelayException,
  ServerException,
  ServiceUnavailableException,
  StartInsightsRefreshRequest,
  StartInsightsRefreshResponseContent,
  TagResourceRequest,
  ThrottlingException,
  UnsupportedAvailabilityZoneException,
  UntagResourceRequest,
  UpdateAccessEntryRequest,
  UpdateAccessEntryResponseContent,
  UpdateAddonRequest,
  UpdateAddonResponseContent,
  UpdateCapabilityRequest,
  UpdateCapabilityResponseContent,
  UpdateClusterConfigRequest,
  UpdateClusterConfigResponseContent,
  UpdateClusterVersionRequest,
  UpdateClusterVersionResponseContent,
  UpdateEksAnywhereSubscriptionRequest,
  UpdateEksAnywhereSubscriptionResponseContent,
  UpdateNodegroupConfigRequest,
  UpdateNodegroupConfigResponseContent,
  UpdateNodegroupVersionRequest,
  UpdateNodegroupVersionResponseContent,
  UpdatePodIdentityAssociationRequest,
  UpdatePodIdentityAssociationResponseContent,
} from "./schemas.js";

export const eksService: AwsServiceDefinition = {
  service: "com.amazonaws.eks#AWSWesleyFrontend",
  version: "2017-11-01",
  protocol: "restJson1",
  signingName: "eks",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://eks.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://eks.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://eks.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://eks.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://eks.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://eks.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://fips.eks.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://eks.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://eks-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://eks-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://eks-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://eks-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://eks-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://eks.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://eks.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://eks.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://eks.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://eks.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://eks.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://eks-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://eks-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://eks-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://eks-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://eks-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://eks-fips.{region}.api.amazonwebservices.eu",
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

const eksErrors = {
  InvalidParameterException: {
    name: "InvalidParameterException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidParameterException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  ServerException: {
    name: "ServerException",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: ServerException,
  },
  ServiceUnavailableException: {
    name: "ServiceUnavailableException",
    fault: "server",
    httpStatus: 503,
    retryable: null,
    schema: ServiceUnavailableException,
  },
  InvalidRequestException: {
    name: "InvalidRequestException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidRequestException,
  },
  ClientException: {
    name: "ClientException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ClientException,
  },
  ResourceInUseException: {
    name: "ResourceInUseException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ResourceInUseException,
  },
  ThrottlingException: {
    name: "ThrottlingException",
    fault: "client",
    httpStatus: 429,
    retryable: null,
    schema: ThrottlingException,
  },
  InvalidStateException: {
    name: "InvalidStateException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidStateException,
  },
  ResourceLimitExceededException: {
    name: "ResourceLimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceLimitExceededException,
  },
  AccessDeniedException: {
    name: "AccessDeniedException",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: AccessDeniedException,
  },
  UnsupportedAvailabilityZoneException: {
    name: "UnsupportedAvailabilityZoneException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnsupportedAvailabilityZoneException,
  },
  BadRequestException: {
    name: "BadRequestException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: BadRequestException,
  },
  NotFoundException: {
    name: "NotFoundException",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: NotFoundException,
  },
  ResourcePropagationDelayException: {
    name: "ResourcePropagationDelayException",
    fault: "client",
    httpStatus: 428,
    retryable: null,
    schema: ResourcePropagationDelayException,
  },
};

const activateCertificateAuthorityOperation = {
  name: "ActivateCertificateAuthority",
  method: "POST",
  path: "/clusters/:clusterName/certificate-authorities/:certificateAuthorityId/activate",
  headers: {},
  idempotencyTokens: ["clientRequestToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: ActivateCertificateAuthorityRequest.mapFields(
      Fx.Struct.pick(["clusterName", "certificateAuthorityId"]),
    ),
    payload: ActivateCertificateAuthorityRequest.mapFields(
      Fx.Struct.pick(["clientRequestToken"]),
    ),
  },
  input: ActivateCertificateAuthorityRequest,
  output: ActivateCertificateAuthorityResponseContent,
  errors: [
    eksErrors.InvalidParameterException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
    eksErrors.ServiceUnavailableException,
  ],
} as const;

const associateAccessPolicyOperation = {
  name: "AssociateAccessPolicy",
  method: "POST",
  path: "/clusters/:clusterName/access-entries/:principalArn/access-policies",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: AssociateAccessPolicyRequest.mapFields(
      Fx.Struct.pick(["clusterName", "principalArn"]),
    ),
    payload: AssociateAccessPolicyRequest.mapFields(
      Fx.Struct.pick(["policyArn", "accessScope"]),
    ),
  },
  input: AssociateAccessPolicyRequest,
  output: AssociateAccessPolicyResponseContent,
  errors: [
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const associateEncryptionConfigOperation = {
  name: "AssociateEncryptionConfig",
  method: "POST",
  path: "/clusters/:clusterName/encryption-config/associate",
  headers: {},
  idempotencyTokens: ["clientRequestToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: AssociateEncryptionConfigRequest.mapFields(
      Fx.Struct.pick(["clusterName"]),
    ),
    payload: AssociateEncryptionConfigRequest.mapFields(
      Fx.Struct.pick(["encryptionConfig", "clientRequestToken"]),
    ),
  },
  input: AssociateEncryptionConfigRequest,
  output: AssociateEncryptionConfigResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceInUseException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
    eksErrors.ThrottlingException,
  ],
} as const;

const associateIdentityProviderConfigOperation = {
  name: "AssociateIdentityProviderConfig",
  method: "POST",
  path: "/clusters/:clusterName/identity-provider-configs/associate",
  headers: {},
  idempotencyTokens: ["clientRequestToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: AssociateIdentityProviderConfigRequest.mapFields(
      Fx.Struct.pick(["clusterName"]),
    ),
    payload: AssociateIdentityProviderConfigRequest.mapFields(
      Fx.Struct.pick(["clientRequestToken", "oidc", "tags"]),
    ),
  },
  input: AssociateIdentityProviderConfigRequest,
  output: AssociateIdentityProviderConfigResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceInUseException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
    eksErrors.ThrottlingException,
  ],
} as const;

const cancelUpdateOperation = {
  name: "CancelUpdate",
  method: "POST",
  path: "/clusters/:name/updates/:updateId/cancel-update",
  headers: {},
  idempotencyTokens: ["clientRequestToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: CancelUpdateRequest.mapFields(Fx.Struct.pick(["updateId", "name"])),
    payload: CancelUpdateRequest.mapFields(
      Fx.Struct.pick(["clientRequestToken"]),
    ),
  },
  input: CancelUpdateRequest,
  output: CancelUpdateResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.InvalidStateException,
    eksErrors.ResourceInUseException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
    eksErrors.ThrottlingException,
  ],
} as const;

const createAccessEntryOperation = {
  name: "CreateAccessEntry",
  method: "POST",
  path: "/clusters/:clusterName/access-entries",
  headers: {},
  idempotencyTokens: ["clientRequestToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: CreateAccessEntryRequest.mapFields(Fx.Struct.pick(["clusterName"])),
    payload: CreateAccessEntryRequest.mapFields(
      Fx.Struct.pick([
        "kubernetesGroups",
        "clientRequestToken",
        "type",
        "principalArn",
        "tags",
        "username",
      ]),
    ),
  },
  input: CreateAccessEntryRequest,
  output: CreateAccessEntryResponseContent,
  errors: [
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceInUseException,
    eksErrors.ResourceLimitExceededException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const createAddonOperation = {
  name: "CreateAddon",
  method: "POST",
  path: "/clusters/:clusterName/addons",
  headers: {},
  idempotencyTokens: ["clientRequestToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: CreateAddonRequest.mapFields(Fx.Struct.pick(["clusterName"])),
    payload: CreateAddonRequest.mapFields(
      Fx.Struct.pick([
        "resolveConflicts",
        "addonName",
        "clientRequestToken",
        "podIdentityAssociations",
        "namespaceConfig",
        "addonVersion",
        "serviceAccountRoleArn",
        "configurationValues",
        "tags",
      ]),
    ),
  },
  input: CreateAddonRequest,
  output: CreateAddonResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceInUseException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const createCapabilityOperation = {
  name: "CreateCapability",
  method: "POST",
  path: "/clusters/:clusterName/capabilities",
  headers: {},
  idempotencyTokens: ["clientRequestToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: CreateCapabilityRequest.mapFields(Fx.Struct.pick(["clusterName"])),
    payload: CreateCapabilityRequest.mapFields(
      Fx.Struct.pick([
        "clientRequestToken",
        "capabilityName",
        "configuration",
        "roleArn",
        "type",
        "deletePropagationPolicy",
        "tags",
      ]),
    ),
  },
  input: CreateCapabilityRequest,
  output: CreateCapabilityResponseContent,
  errors: [
    eksErrors.AccessDeniedException,
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceInUseException,
    eksErrors.ResourceLimitExceededException,
    eksErrors.ServerException,
    eksErrors.ThrottlingException,
  ],
} as const;

const createCertificateAuthorityOperation = {
  name: "CreateCertificateAuthority",
  method: "POST",
  path: "/clusters/:clusterName/certificate-authorities",
  headers: {},
  idempotencyTokens: ["clientRequestToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: CreateCertificateAuthorityRequest.mapFields(
      Fx.Struct.pick(["clusterName"]),
    ),
    payload: CreateCertificateAuthorityRequest.mapFields(
      Fx.Struct.pick(["clientRequestToken"]),
    ),
  },
  input: CreateCertificateAuthorityRequest,
  output: CreateCertificateAuthorityResponseContent,
  errors: [
    eksErrors.InvalidParameterException,
    eksErrors.ResourceInUseException,
    eksErrors.ResourceLimitExceededException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
    eksErrors.ServiceUnavailableException,
  ],
} as const;

const createClusterOperation = {
  name: "CreateCluster",
  method: "POST",
  path: "/clusters",
  headers: {},
  idempotencyTokens: ["clientRequestToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: CreateClusterRequest.mapFields(
      Fx.Struct.pick([
        "encryptionConfig",
        "storageConfig",
        "computeConfig",
        "kubeSchedulerConfig",
        "zonalShiftConfig",
        "version",
        "tags",
        "remoteNetworkConfig",
        "deletionProtection",
        "controlPlaneScalingConfig",
        "bootstrapSelfManagedAddons",
        "upgradePolicy",
        "resourcesVpcConfig",
        "clientRequestToken",
        "kubeApiServerConfig",
        "roleArn",
        "name",
        "logging",
        "accessConfig",
        "kubernetesNetworkConfig",
        "outpostConfig",
        "kubeControllerManagerConfig",
      ]),
    ),
  },
  input: CreateClusterRequest,
  output: CreateClusterResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.ResourceInUseException,
    eksErrors.ResourceLimitExceededException,
    eksErrors.ServerException,
    eksErrors.ServiceUnavailableException,
    eksErrors.UnsupportedAvailabilityZoneException,
  ],
} as const;

const createEksAnywhereSubscriptionOperation = {
  name: "CreateEksAnywhereSubscription",
  method: "POST",
  path: "/eks-anywhere-subscriptions",
  headers: {},
  idempotencyTokens: ["clientRequestToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: CreateEksAnywhereSubscriptionRequest.mapFields(
      Fx.Struct.pick([
        "licenseType",
        "licenseQuantity",
        "clientRequestToken",
        "name",
        "autoRenew",
        "term",
        "tags",
      ]),
    ),
  },
  input: CreateEksAnywhereSubscriptionRequest,
  output: CreateEksAnywhereSubscriptionResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.ResourceLimitExceededException,
    eksErrors.ServerException,
    eksErrors.ServiceUnavailableException,
  ],
} as const;

const createFargateProfileOperation = {
  name: "CreateFargateProfile",
  method: "POST",
  path: "/clusters/:clusterName/fargate-profiles",
  headers: {},
  idempotencyTokens: ["clientRequestToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: CreateFargateProfileRequest.mapFields(
      Fx.Struct.pick(["clusterName"]),
    ),
    payload: CreateFargateProfileRequest.mapFields(
      Fx.Struct.pick([
        "podExecutionRoleArn",
        "fargateProfileName",
        "clientRequestToken",
        "subnets",
        "selectors",
        "tags",
      ]),
    ),
  },
  input: CreateFargateProfileRequest,
  output: CreateFargateProfileResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceLimitExceededException,
    eksErrors.ServerException,
    eksErrors.UnsupportedAvailabilityZoneException,
  ],
} as const;

const createNodegroupOperation = {
  name: "CreateNodegroup",
  method: "POST",
  path: "/clusters/:clusterName/node-groups",
  headers: {},
  idempotencyTokens: ["clientRequestToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: CreateNodegroupRequest.mapFields(Fx.Struct.pick(["clusterName"])),
    payload: CreateNodegroupRequest.mapFields(
      Fx.Struct.pick([
        "scalingConfig",
        "warmPoolConfig",
        "instanceTypes",
        "capacityType",
        "releaseVersion",
        "taints",
        "nodeRepairConfig",
        "version",
        "labels",
        "tags",
        "diskSize",
        "nodegroupName",
        "clientRequestToken",
        "updateConfig",
        "nodeRole",
        "launchTemplate",
        "subnets",
        "amiType",
        "remoteAccess",
      ]),
    ),
  },
  input: CreateNodegroupRequest,
  output: CreateNodegroupResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceInUseException,
    eksErrors.ResourceLimitExceededException,
    eksErrors.ServerException,
    eksErrors.ServiceUnavailableException,
  ],
} as const;

const createPodIdentityAssociationOperation = {
  name: "CreatePodIdentityAssociation",
  method: "POST",
  path: "/clusters/:clusterName/pod-identity-associations",
  headers: {},
  idempotencyTokens: ["clientRequestToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: CreatePodIdentityAssociationRequest.mapFields(
      Fx.Struct.pick(["clusterName"]),
    ),
    payload: CreatePodIdentityAssociationRequest.mapFields(
      Fx.Struct.pick([
        "targetRoleArn",
        "clientRequestToken",
        "roleArn",
        "namespace",
        "serviceAccount",
        "disableSessionTags",
        "tags",
        "policy",
      ]),
    ),
  },
  input: CreatePodIdentityAssociationRequest,
  output: CreatePodIdentityAssociationResponseContent,
  errors: [
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceInUseException,
    eksErrors.ResourceLimitExceededException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const deleteAccessEntryOperation = {
  name: "DeleteAccessEntry",
  method: "DELETE",
  path: "/clusters/:clusterName/access-entries/:principalArn",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DeleteAccessEntryRequest.mapFields(
      Fx.Struct.pick(["clusterName", "principalArn"]),
    ),
  },
  input: DeleteAccessEntryRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    eksErrors.InvalidRequestException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const deleteAddonOperation = {
  name: "DeleteAddon",
  method: "DELETE",
  path: "/clusters/:clusterName/addons/:addonName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DeleteAddonRequest.mapFields(
      Fx.Struct.pick(["addonName", "clusterName"]),
    ),
    query: DeleteAddonRequest.mapFields(Fx.Struct.pick(["preserve"])),
  },
  input: DeleteAddonRequest,
  output: DeleteAddonResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const deleteCapabilityOperation = {
  name: "DeleteCapability",
  method: "DELETE",
  path: "/clusters/:clusterName/capabilities/:capabilityName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DeleteCapabilityRequest.mapFields(
      Fx.Struct.pick(["capabilityName", "clusterName"]),
    ),
  },
  input: DeleteCapabilityRequest,
  output: DeleteCapabilityResponseContent,
  errors: [
    eksErrors.AccessDeniedException,
    eksErrors.InvalidParameterException,
    eksErrors.ResourceInUseException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const deleteCertificateAuthorityOperation = {
  name: "DeleteCertificateAuthority",
  method: "DELETE",
  path: "/clusters/:clusterName/certificate-authorities/:certificateAuthorityId",
  headers: {},
  idempotencyTokens: ["clientRequestToken"],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DeleteCertificateAuthorityRequest.mapFields(
      Fx.Struct.pick(["clusterName", "certificateAuthorityId"]),
    ),
    query: DeleteCertificateAuthorityRequest.mapFields(
      Fx.Struct.pick(["clientRequestToken"]),
    ),
  },
  input: DeleteCertificateAuthorityRequest,
  output: DeleteCertificateAuthorityResponseContent,
  errors: [
    eksErrors.InvalidParameterException,
    eksErrors.ResourceInUseException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
    eksErrors.ServiceUnavailableException,
  ],
} as const;

const deleteClusterOperation = {
  name: "DeleteCluster",
  method: "DELETE",
  path: "/clusters/:name",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DeleteClusterRequest.mapFields(Fx.Struct.pick(["name"])),
  },
  input: DeleteClusterRequest,
  output: DeleteClusterResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceInUseException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
    eksErrors.ServiceUnavailableException,
  ],
} as const;

const deleteEksAnywhereSubscriptionOperation = {
  name: "DeleteEksAnywhereSubscription",
  method: "DELETE",
  path: "/eks-anywhere-subscriptions/:id",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DeleteEksAnywhereSubscriptionRequest.mapFields(
      Fx.Struct.pick(["id"]),
    ),
  },
  input: DeleteEksAnywhereSubscriptionRequest,
  output: DeleteEksAnywhereSubscriptionResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const deleteFargateProfileOperation = {
  name: "DeleteFargateProfile",
  method: "DELETE",
  path: "/clusters/:clusterName/fargate-profiles/:fargateProfileName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DeleteFargateProfileRequest.mapFields(
      Fx.Struct.pick(["fargateProfileName", "clusterName"]),
    ),
  },
  input: DeleteFargateProfileRequest,
  output: DeleteFargateProfileResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const deleteNodegroupOperation = {
  name: "DeleteNodegroup",
  method: "DELETE",
  path: "/clusters/:clusterName/node-groups/:nodegroupName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DeleteNodegroupRequest.mapFields(
      Fx.Struct.pick(["nodegroupName", "clusterName"]),
    ),
  },
  input: DeleteNodegroupRequest,
  output: DeleteNodegroupResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.ResourceInUseException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
    eksErrors.ServiceUnavailableException,
  ],
} as const;

const deletePodIdentityAssociationOperation = {
  name: "DeletePodIdentityAssociation",
  method: "DELETE",
  path: "/clusters/:clusterName/pod-identity-associations/:associationId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DeletePodIdentityAssociationRequest.mapFields(
      Fx.Struct.pick(["clusterName", "associationId"]),
    ),
  },
  input: DeletePodIdentityAssociationRequest,
  output: DeletePodIdentityAssociationResponseContent,
  errors: [
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const deregisterClusterOperation = {
  name: "DeregisterCluster",
  method: "DELETE",
  path: "/cluster-registrations/:name",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DeregisterClusterRequest.mapFields(Fx.Struct.pick(["name"])),
  },
  input: DeregisterClusterRequest,
  output: DeregisterClusterResponseContent,
  errors: [
    eksErrors.AccessDeniedException,
    eksErrors.ClientException,
    eksErrors.ResourceInUseException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
    eksErrors.ServiceUnavailableException,
  ],
} as const;

const describeAccessEntryOperation = {
  name: "DescribeAccessEntry",
  method: "GET",
  path: "/clusters/:clusterName/access-entries/:principalArn",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribeAccessEntryRequest.mapFields(
      Fx.Struct.pick(["clusterName", "principalArn"]),
    ),
  },
  input: DescribeAccessEntryRequest,
  output: DescribeAccessEntryResponseContent,
  errors: [
    eksErrors.InvalidRequestException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const describeAddonOperation = {
  name: "DescribeAddon",
  method: "GET",
  path: "/clusters/:clusterName/addons/:addonName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribeAddonRequest.mapFields(
      Fx.Struct.pick(["addonName", "clusterName"]),
    ),
  },
  input: DescribeAddonRequest,
  output: DescribeAddonResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const describeAddonConfigurationOperation = {
  name: "DescribeAddonConfiguration",
  method: "GET",
  path: "/addons/configuration-schemas",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: DescribeAddonConfigurationRequest.mapFields(
      Fx.Struct.pick(["addonName", "addonVersion"]),
    ),
  },
  input: DescribeAddonConfigurationRequest,
  output: DescribeAddonConfigurationResponseContent,
  errors: [
    eksErrors.InvalidParameterException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const describeAddonVersionsOperation = {
  name: "DescribeAddonVersions",
  method: "GET",
  path: "/addons/supported-versions",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "addons",
    pageSize: "maxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: DescribeAddonVersionsRequest.mapFields(
      Fx.Struct.pick([
        "types",
        "addonName",
        "maxResults",
        "nextToken",
        "publishers",
        "owners",
        "kubernetesVersion",
      ]),
    ),
  },
  input: DescribeAddonVersionsRequest,
  output: DescribeAddonVersionsResponseContent,
  errors: [
    eksErrors.InvalidParameterException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const describeCapabilityOperation = {
  name: "DescribeCapability",
  method: "GET",
  path: "/clusters/:clusterName/capabilities/:capabilityName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribeCapabilityRequest.mapFields(
      Fx.Struct.pick(["capabilityName", "clusterName"]),
    ),
  },
  input: DescribeCapabilityRequest,
  output: DescribeCapabilityResponseContent,
  errors: [
    eksErrors.AccessDeniedException,
    eksErrors.InvalidParameterException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const describeCertificateAuthorityOperation = {
  name: "DescribeCertificateAuthority",
  method: "GET",
  path: "/clusters/:clusterName/certificate-authorities/:certificateAuthorityId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribeCertificateAuthorityRequest.mapFields(
      Fx.Struct.pick(["clusterName", "certificateAuthorityId"]),
    ),
  },
  input: DescribeCertificateAuthorityRequest,
  output: DescribeCertificateAuthorityResponseContent,
  errors: [
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
    eksErrors.ServiceUnavailableException,
  ],
} as const;

const describeClusterOperation = {
  name: "DescribeCluster",
  method: "GET",
  path: "/clusters/:name",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribeClusterRequest.mapFields(Fx.Struct.pick(["name"])),
  },
  input: DescribeClusterRequest,
  output: DescribeClusterResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
    eksErrors.ServiceUnavailableException,
  ],
} as const;

const describeClusterVersionsOperation = {
  name: "DescribeClusterVersions",
  method: "GET",
  path: "/cluster-versions",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "clusterVersions",
    pageSize: "maxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: DescribeClusterVersionsRequest.mapFields(
      Fx.Struct.pick([
        "clusterType",
        "clusterVersions",
        "maxResults",
        "nextToken",
        "includeAll",
        "versionStatus",
        "defaultOnly",
        "status",
      ]),
    ),
  },
  input: DescribeClusterVersionsRequest,
  output: DescribeClusterVersionsResponseContent,
  errors: [
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ServerException,
  ],
} as const;

const describeEksAnywhereSubscriptionOperation = {
  name: "DescribeEksAnywhereSubscription",
  method: "GET",
  path: "/eks-anywhere-subscriptions/:id",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribeEksAnywhereSubscriptionRequest.mapFields(
      Fx.Struct.pick(["id"]),
    ),
  },
  input: DescribeEksAnywhereSubscriptionRequest,
  output: DescribeEksAnywhereSubscriptionResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
    eksErrors.ServiceUnavailableException,
  ],
} as const;

const describeFargateProfileOperation = {
  name: "DescribeFargateProfile",
  method: "GET",
  path: "/clusters/:clusterName/fargate-profiles/:fargateProfileName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribeFargateProfileRequest.mapFields(
      Fx.Struct.pick(["fargateProfileName", "clusterName"]),
    ),
  },
  input: DescribeFargateProfileRequest,
  output: DescribeFargateProfileResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const describeIdentityProviderConfigOperation = {
  name: "DescribeIdentityProviderConfig",
  method: "POST",
  path: "/clusters/:clusterName/identity-provider-configs/describe",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: DescribeIdentityProviderConfigRequest.mapFields(
      Fx.Struct.pick(["clusterName"]),
    ),
    payload: DescribeIdentityProviderConfigRequest.mapFields(
      Fx.Struct.pick(["identityProviderConfig"]),
    ),
  },
  input: DescribeIdentityProviderConfigRequest,
  output: DescribeIdentityProviderConfigResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
    eksErrors.ServiceUnavailableException,
  ],
} as const;

const describeInsightOperation = {
  name: "DescribeInsight",
  method: "GET",
  path: "/clusters/:clusterName/insights/:id",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribeInsightRequest.mapFields(
      Fx.Struct.pick(["clusterName", "id"]),
    ),
  },
  input: DescribeInsightRequest,
  output: DescribeInsightResponseContent,
  errors: [
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const describeInsightsRefreshOperation = {
  name: "DescribeInsightsRefresh",
  method: "GET",
  path: "/clusters/:clusterName/insights-refresh",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribeInsightsRefreshRequest.mapFields(
      Fx.Struct.pick(["clusterName"]),
    ),
  },
  input: DescribeInsightsRefreshRequest,
  output: DescribeInsightsRefreshResponseContent,
  errors: [
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const describeNodegroupOperation = {
  name: "DescribeNodegroup",
  method: "GET",
  path: "/clusters/:clusterName/node-groups/:nodegroupName",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribeNodegroupRequest.mapFields(
      Fx.Struct.pick(["nodegroupName", "clusterName"]),
    ),
  },
  input: DescribeNodegroupRequest,
  output: DescribeNodegroupResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
    eksErrors.ServiceUnavailableException,
  ],
} as const;

const describePodIdentityAssociationOperation = {
  name: "DescribePodIdentityAssociation",
  method: "GET",
  path: "/clusters/:clusterName/pod-identity-associations/:associationId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribePodIdentityAssociationRequest.mapFields(
      Fx.Struct.pick(["clusterName", "associationId"]),
    ),
  },
  input: DescribePodIdentityAssociationRequest,
  output: DescribePodIdentityAssociationResponseContent,
  errors: [
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const describeUpdateOperation = {
  name: "DescribeUpdate",
  method: "GET",
  path: "/clusters/:name/updates/:updateId",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DescribeUpdateRequest.mapFields(
      Fx.Struct.pick(["updateId", "name"]),
    ),
    query: DescribeUpdateRequest.mapFields(
      Fx.Struct.pick(["nodegroupName", "addonName", "capabilityName"]),
    ),
  },
  input: DescribeUpdateRequest,
  output: DescribeUpdateResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const disassociateAccessPolicyOperation = {
  name: "DisassociateAccessPolicy",
  method: "DELETE",
  path: "/clusters/:clusterName/access-entries/:principalArn/access-policies/:policyArn",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: DisassociateAccessPolicyRequest.mapFields(
      Fx.Struct.pick(["policyArn", "clusterName", "principalArn"]),
    ),
  },
  input: DisassociateAccessPolicyRequest,
  output: HttpApiSchema.Empty(200),
  errors: [
    eksErrors.InvalidRequestException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const disassociateIdentityProviderConfigOperation = {
  name: "DisassociateIdentityProviderConfig",
  method: "POST",
  path: "/clusters/:clusterName/identity-provider-configs/disassociate",
  headers: {},
  idempotencyTokens: ["clientRequestToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: DisassociateIdentityProviderConfigRequest.mapFields(
      Fx.Struct.pick(["clusterName"]),
    ),
    payload: DisassociateIdentityProviderConfigRequest.mapFields(
      Fx.Struct.pick(["identityProviderConfig", "clientRequestToken"]),
    ),
  },
  input: DisassociateIdentityProviderConfigRequest,
  output: DisassociateIdentityProviderConfigResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceInUseException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
    eksErrors.ThrottlingException,
  ],
} as const;

const listAccessEntriesOperation = {
  name: "ListAccessEntries",
  method: "GET",
  path: "/clusters/:clusterName/access-entries",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "accessEntries",
    pageSize: "maxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: ListAccessEntriesRequest.mapFields(Fx.Struct.pick(["clusterName"])),
    query: ListAccessEntriesRequest.mapFields(
      Fx.Struct.pick(["associatedPolicyArn", "maxResults", "nextToken"]),
    ),
  },
  input: ListAccessEntriesRequest,
  output: ListAccessEntriesResponseContent,
  errors: [
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const listAccessPoliciesOperation = {
  name: "ListAccessPolicies",
  method: "GET",
  path: "/access-policies",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "accessPolicies",
    pageSize: "maxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: ListAccessPoliciesRequest.mapFields(
      Fx.Struct.pick(["maxResults", "nextToken"]),
    ),
  },
  input: ListAccessPoliciesRequest,
  output: ListAccessPoliciesResponseContent,
  errors: [eksErrors.ServerException],
} as const;

const listAddonsOperation = {
  name: "ListAddons",
  method: "GET",
  path: "/clusters/:clusterName/addons",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "addons",
    pageSize: "maxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: ListAddonsRequest.mapFields(Fx.Struct.pick(["clusterName"])),
    query: ListAddonsRequest.mapFields(
      Fx.Struct.pick(["maxResults", "nextToken"]),
    ),
  },
  input: ListAddonsRequest,
  output: ListAddonsResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const listAssociatedAccessPoliciesOperation = {
  name: "ListAssociatedAccessPolicies",
  method: "GET",
  path: "/clusters/:clusterName/access-entries/:principalArn/access-policies",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "associatedAccessPolicies",
    pageSize: "maxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: ListAssociatedAccessPoliciesRequest.mapFields(
      Fx.Struct.pick(["clusterName", "principalArn"]),
    ),
    query: ListAssociatedAccessPoliciesRequest.mapFields(
      Fx.Struct.pick(["maxResults", "nextToken"]),
    ),
  },
  input: ListAssociatedAccessPoliciesRequest,
  output: ListAssociatedAccessPoliciesResponseContent,
  errors: [
    eksErrors.InvalidRequestException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const listCapabilitiesOperation = {
  name: "ListCapabilities",
  method: "GET",
  path: "/clusters/:clusterName/capabilities",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "capabilities",
    pageSize: "maxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: ListCapabilitiesRequest.mapFields(Fx.Struct.pick(["clusterName"])),
    query: ListCapabilitiesRequest.mapFields(
      Fx.Struct.pick(["nextToken", "maxResults"]),
    ),
  },
  input: ListCapabilitiesRequest,
  output: ListCapabilitiesResponseContent,
  errors: [eksErrors.InvalidParameterException, eksErrors.ServerException],
} as const;

const listCertificateAuthoritiesOperation = {
  name: "ListCertificateAuthorities",
  method: "GET",
  path: "/clusters/:clusterName/certificate-authorities",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "certificateAuthorities",
    pageSize: "maxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: ListCertificateAuthoritiesRequest.mapFields(
      Fx.Struct.pick(["clusterName"]),
    ),
    query: ListCertificateAuthoritiesRequest.mapFields(
      Fx.Struct.pick(["maxResults", "nextToken"]),
    ),
  },
  input: ListCertificateAuthoritiesRequest,
  output: ListCertificateAuthoritiesResponseContent,
  errors: [
    eksErrors.InvalidParameterException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
    eksErrors.ServiceUnavailableException,
  ],
} as const;

const listClustersOperation = {
  name: "ListClusters",
  method: "GET",
  path: "/clusters",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "clusters",
    pageSize: "maxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: ListClustersRequest.mapFields(
      Fx.Struct.pick(["include", "maxResults", "nextToken"]),
    ),
  },
  input: ListClustersRequest,
  output: ListClustersResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.ServerException,
    eksErrors.ServiceUnavailableException,
  ],
} as const;

const listEksAnywhereSubscriptionsOperation = {
  name: "ListEksAnywhereSubscriptions",
  method: "GET",
  path: "/eks-anywhere-subscriptions",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "subscriptions",
    pageSize: "maxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    query: ListEksAnywhereSubscriptionsRequest.mapFields(
      Fx.Struct.pick(["maxResults", "nextToken", "includeStatus"]),
    ),
  },
  input: ListEksAnywhereSubscriptionsRequest,
  output: ListEksAnywhereSubscriptionsResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.ServerException,
    eksErrors.ServiceUnavailableException,
  ],
} as const;

const listFargateProfilesOperation = {
  name: "ListFargateProfiles",
  method: "GET",
  path: "/clusters/:clusterName/fargate-profiles",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "fargateProfileNames",
    pageSize: "maxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: ListFargateProfilesRequest.mapFields(
      Fx.Struct.pick(["clusterName"]),
    ),
    query: ListFargateProfilesRequest.mapFields(
      Fx.Struct.pick(["maxResults", "nextToken"]),
    ),
  },
  input: ListFargateProfilesRequest,
  output: ListFargateProfilesResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const listIdentityProviderConfigsOperation = {
  name: "ListIdentityProviderConfigs",
  method: "GET",
  path: "/clusters/:clusterName/identity-provider-configs",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "identityProviderConfigs",
    pageSize: "maxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: ListIdentityProviderConfigsRequest.mapFields(
      Fx.Struct.pick(["clusterName"]),
    ),
    query: ListIdentityProviderConfigsRequest.mapFields(
      Fx.Struct.pick(["maxResults", "nextToken"]),
    ),
  },
  input: ListIdentityProviderConfigsRequest,
  output: ListIdentityProviderConfigsResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
    eksErrors.ServiceUnavailableException,
  ],
} as const;

const listInsightsOperation = {
  name: "ListInsights",
  method: "POST",
  path: "/clusters/:clusterName/insights",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "insights",
    pageSize: "maxResults",
  },
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: ListInsightsRequest.mapFields(Fx.Struct.pick(["clusterName"])),
    payload: ListInsightsRequest.mapFields(
      Fx.Struct.pick(["filter", "maxResults", "nextToken"]),
    ),
  },
  input: ListInsightsRequest,
  output: ListInsightsResponseContent,
  errors: [
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const listNodegroupsOperation = {
  name: "ListNodegroups",
  method: "GET",
  path: "/clusters/:clusterName/node-groups",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "nodegroups",
    pageSize: "maxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: ListNodegroupsRequest.mapFields(Fx.Struct.pick(["clusterName"])),
    query: ListNodegroupsRequest.mapFields(
      Fx.Struct.pick(["maxResults", "nextToken"]),
    ),
  },
  input: ListNodegroupsRequest,
  output: ListNodegroupsResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
    eksErrors.ServiceUnavailableException,
  ],
} as const;

const listPodIdentityAssociationsOperation = {
  name: "ListPodIdentityAssociations",
  method: "GET",
  path: "/clusters/:clusterName/pod-identity-associations",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "associations",
    pageSize: "maxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: ListPodIdentityAssociationsRequest.mapFields(
      Fx.Struct.pick(["clusterName"]),
    ),
    query: ListPodIdentityAssociationsRequest.mapFields(
      Fx.Struct.pick([
        "maxResults",
        "nextToken",
        "namespace",
        "serviceAccount",
      ]),
    ),
  },
  input: ListPodIdentityAssociationsRequest,
  output: ListPodIdentityAssociationsResponseContent,
  errors: [
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "GET",
  path: "/tags/:resourceArn",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: ListTagsForResourceRequest.mapFields(
      Fx.Struct.pick(["resourceArn"]),
    ),
  },
  input: ListTagsForResourceRequest,
  output: ListTagsForResourceResponseContent,
  errors: [eksErrors.BadRequestException, eksErrors.NotFoundException],
} as const;

const listUpdatesOperation = {
  name: "ListUpdates",
  method: "GET",
  path: "/clusters/:name/updates",
  headers: {},
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "updateIds",
    pageSize: "maxResults",
  },
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: ListUpdatesRequest.mapFields(Fx.Struct.pick(["name"])),
    query: ListUpdatesRequest.mapFields(
      Fx.Struct.pick([
        "nodegroupName",
        "addonName",
        "capabilityName",
        "nextToken",
        "maxResults",
      ]),
    ),
  },
  input: ListUpdatesRequest,
  output: ListUpdatesResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const registerClusterOperation = {
  name: "RegisterCluster",
  method: "POST",
  path: "/cluster-registrations",
  headers: {},
  idempotencyTokens: ["clientRequestToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    payload: RegisterClusterRequest.mapFields(
      Fx.Struct.pick(["clientRequestToken", "name", "connectorConfig", "tags"]),
    ),
  },
  input: RegisterClusterRequest,
  output: RegisterClusterResponseContent,
  errors: [
    eksErrors.AccessDeniedException,
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.ResourceInUseException,
    eksErrors.ResourceLimitExceededException,
    eksErrors.ResourcePropagationDelayException,
    eksErrors.ServerException,
    eksErrors.ServiceUnavailableException,
  ],
} as const;

const startInsightsRefreshOperation = {
  name: "StartInsightsRefresh",
  method: "POST",
  path: "/clusters/:clusterName/insights-refresh",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: StartInsightsRefreshRequest.mapFields(
      Fx.Struct.pick(["clusterName"]),
    ),
  },
  input: StartInsightsRefreshRequest,
  output: StartInsightsRefreshResponseContent,
  errors: [
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/tags/:resourceArn",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: TagResourceRequest.mapFields(Fx.Struct.pick(["resourceArn"])),
    payload: TagResourceRequest.mapFields(Fx.Struct.pick(["tags"])),
  },
  input: TagResourceRequest,
  output: HttpApiSchema.Empty(200),
  errors: [eksErrors.BadRequestException, eksErrors.NotFoundException],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "DELETE",
  path: "/tags/:resourceArn",
  headers: {},
  idempotencyTokens: [],
  pagination: {},
  rest: {
    status: 200,
    body: false,
  },
  requestFields: {
    params: UntagResourceRequest.mapFields(Fx.Struct.pick(["resourceArn"])),
    query: UntagResourceRequest.mapFields(Fx.Struct.pick(["tagKeys"])),
  },
  input: UntagResourceRequest,
  output: HttpApiSchema.Empty(200),
  errors: [eksErrors.BadRequestException, eksErrors.NotFoundException],
} as const;

const updateAccessEntryOperation = {
  name: "UpdateAccessEntry",
  method: "POST",
  path: "/clusters/:clusterName/access-entries/:principalArn",
  headers: {},
  idempotencyTokens: ["clientRequestToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateAccessEntryRequest.mapFields(
      Fx.Struct.pick(["clusterName", "principalArn"]),
    ),
    payload: UpdateAccessEntryRequest.mapFields(
      Fx.Struct.pick(["kubernetesGroups", "clientRequestToken", "username"]),
    ),
  },
  input: UpdateAccessEntryRequest,
  output: UpdateAccessEntryResponseContent,
  errors: [
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const updateAddonOperation = {
  name: "UpdateAddon",
  method: "POST",
  path: "/clusters/:clusterName/addons/:addonName/update",
  headers: {},
  idempotencyTokens: ["clientRequestToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateAddonRequest.mapFields(
      Fx.Struct.pick(["addonName", "clusterName"]),
    ),
    payload: UpdateAddonRequest.mapFields(
      Fx.Struct.pick([
        "resolveConflicts",
        "clientRequestToken",
        "podIdentityAssociations",
        "addonVersion",
        "serviceAccountRoleArn",
        "configurationValues",
      ]),
    ),
  },
  input: UpdateAddonRequest,
  output: UpdateAddonResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceInUseException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const updateCapabilityOperation = {
  name: "UpdateCapability",
  method: "POST",
  path: "/clusters/:clusterName/capabilities/:capabilityName",
  headers: {},
  idempotencyTokens: ["clientRequestToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateCapabilityRequest.mapFields(
      Fx.Struct.pick(["capabilityName", "clusterName"]),
    ),
    payload: UpdateCapabilityRequest.mapFields(
      Fx.Struct.pick([
        "clientRequestToken",
        "configuration",
        "roleArn",
        "deletePropagationPolicy",
      ]),
    ),
  },
  input: UpdateCapabilityRequest,
  output: UpdateCapabilityResponseContent,
  errors: [
    eksErrors.AccessDeniedException,
    eksErrors.InvalidParameterException,
    eksErrors.ResourceInUseException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const updateClusterConfigOperation = {
  name: "UpdateClusterConfig",
  method: "POST",
  path: "/clusters/:name/update-config",
  headers: {},
  idempotencyTokens: ["clientRequestToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateClusterConfigRequest.mapFields(Fx.Struct.pick(["name"])),
    payload: UpdateClusterConfigRequest.mapFields(
      Fx.Struct.pick([
        "storageConfig",
        "computeConfig",
        "kubeSchedulerConfig",
        "zonalShiftConfig",
        "remoteNetworkConfig",
        "deletionProtection",
        "controlPlaneScalingConfig",
        "upgradePolicy",
        "resourcesVpcConfig",
        "clientRequestToken",
        "kubeApiServerConfig",
        "logging",
        "accessConfig",
        "kubernetesNetworkConfig",
        "kubeControllerManagerConfig",
      ]),
    ),
  },
  input: UpdateClusterConfigRequest,
  output: UpdateClusterConfigResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceInUseException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
    eksErrors.ThrottlingException,
  ],
} as const;

const updateClusterVersionOperation = {
  name: "UpdateClusterVersion",
  method: "POST",
  path: "/clusters/:name/updates",
  headers: {},
  idempotencyTokens: ["clientRequestToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateClusterVersionRequest.mapFields(Fx.Struct.pick(["name"])),
    payload: UpdateClusterVersionRequest.mapFields(
      Fx.Struct.pick([
        "clientRequestToken",
        "rollbackConfig",
        "force",
        "version",
      ]),
    ),
  },
  input: UpdateClusterVersionRequest,
  output: UpdateClusterVersionResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.InvalidStateException,
    eksErrors.ResourceInUseException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
    eksErrors.ThrottlingException,
  ],
} as const;

const updateEksAnywhereSubscriptionOperation = {
  name: "UpdateEksAnywhereSubscription",
  method: "POST",
  path: "/eks-anywhere-subscriptions/:id",
  headers: {},
  idempotencyTokens: ["clientRequestToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateEksAnywhereSubscriptionRequest.mapFields(
      Fx.Struct.pick(["id"]),
    ),
    payload: UpdateEksAnywhereSubscriptionRequest.mapFields(
      Fx.Struct.pick(["clientRequestToken", "autoRenew"]),
    ),
  },
  input: UpdateEksAnywhereSubscriptionRequest,
  output: UpdateEksAnywhereSubscriptionResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const updateNodegroupConfigOperation = {
  name: "UpdateNodegroupConfig",
  method: "POST",
  path: "/clusters/:clusterName/node-groups/:nodegroupName/update-config",
  headers: {},
  idempotencyTokens: ["clientRequestToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateNodegroupConfigRequest.mapFields(
      Fx.Struct.pick(["nodegroupName", "clusterName"]),
    ),
    payload: UpdateNodegroupConfigRequest.mapFields(
      Fx.Struct.pick([
        "scalingConfig",
        "warmPoolConfig",
        "updateConfig",
        "clientRequestToken",
        "taints",
        "nodeRepairConfig",
        "labels",
      ]),
    ),
  },
  input: UpdateNodegroupConfigRequest,
  output: UpdateNodegroupConfigResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceInUseException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const updateNodegroupVersionOperation = {
  name: "UpdateNodegroupVersion",
  method: "POST",
  path: "/clusters/:clusterName/node-groups/:nodegroupName/update-version",
  headers: {},
  idempotencyTokens: ["clientRequestToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdateNodegroupVersionRequest.mapFields(
      Fx.Struct.pick(["nodegroupName", "clusterName"]),
    ),
    payload: UpdateNodegroupVersionRequest.mapFields(
      Fx.Struct.pick([
        "clientRequestToken",
        "releaseVersion",
        "launchTemplate",
        "force",
        "version",
      ]),
    ),
  },
  input: UpdateNodegroupVersionRequest,
  output: UpdateNodegroupVersionResponseContent,
  errors: [
    eksErrors.ClientException,
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceInUseException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

const updatePodIdentityAssociationOperation = {
  name: "UpdatePodIdentityAssociation",
  method: "POST",
  path: "/clusters/:clusterName/pod-identity-associations/:associationId",
  headers: {},
  idempotencyTokens: ["clientRequestToken"],
  pagination: {},
  rest: {
    status: 200,
    body: true,
  },
  requestFields: {
    params: UpdatePodIdentityAssociationRequest.mapFields(
      Fx.Struct.pick(["clusterName", "associationId"]),
    ),
    payload: UpdatePodIdentityAssociationRequest.mapFields(
      Fx.Struct.pick([
        "targetRoleArn",
        "clientRequestToken",
        "roleArn",
        "disableSessionTags",
        "policy",
      ]),
    ),
  },
  input: UpdatePodIdentityAssociationRequest,
  output: UpdatePodIdentityAssociationResponseContent,
  errors: [
    eksErrors.InvalidParameterException,
    eksErrors.InvalidRequestException,
    eksErrors.ResourceNotFoundException,
    eksErrors.ServerException,
  ],
} as const;

/** The makeEKSClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeEKSClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(eksService);
  const bindOperationPages = aws.bindOperationPages(eksService);
  return {
    /** Activates a successor certificate authority (CA) as the signing certificate authority for your cluster, completing a CA rotation. */
    activateCertificateAuthority: bindOperation(
      activateCertificateAuthorityOperation,
    ),
    /** Associates an access policy and its scope to an access entry. For more information about associating access policies, see Associating and disassociating access policies to and from access entries in the Amazon EKS User Guide. */
    associateAccessPolicy: bindOperation(associateAccessPolicyOperation),
    /** Associates an encryption configuration to an existing cluster. */
    associateEncryptionConfig: bindOperation(
      associateEncryptionConfigOperation,
    ),
    /** Associates an identity provider configuration to a cluster. */
    associateIdentityProviderConfig: bindOperation(
      associateIdentityProviderConfigOperation,
    ),
    /** Cancels an in-progress update to an Amazon EKS cluster on a best-effort basis. Cancellation is only performed if the update can be cancelled. Currently, this is supported for VersionRollback update types on EKS Auto Mode clusters when nodes are rolling back. */
    cancelUpdate: bindOperation(cancelUpdateOperation),
    /** Creates an access entry. */
    createAccessEntry: bindOperation(createAccessEntryOperation),
    /** Creates an Amazon EKS add-on. */
    createAddon: bindOperation(createAddonOperation),
    /** Creates a managed capability resource for an Amazon EKS cluster. */
    createCapability: bindOperation(createCapabilityOperation),
    /** Appends a successor certificate authority (CA) to your cluster, beginning the CA rotation process. */
    createCertificateAuthority: bindOperation(
      createCertificateAuthorityOperation,
    ),
    /** Creates an Amazon EKS control plane. */
    createCluster: bindOperation(createClusterOperation),
    /** Creates an EKS Anywhere subscription. When a subscription is created, it is a contract agreement for the length of the term specified in the request. Licenses that are used to validate support are provisioned in Amazon Web Services License Manager and the caller account is granted access to EKS Anywhere Curated Packages. */
    createEksAnywhereSubscription: bindOperation(
      createEksAnywhereSubscriptionOperation,
    ),
    /** Creates an Fargate profile for your Amazon EKS cluster. You must have at least one Fargate profile in a cluster to be able to run pods on Fargate. */
    createFargateProfile: bindOperation(createFargateProfileOperation),
    /** Creates a managed node group for an Amazon EKS cluster. */
    createNodegroup: bindOperation(createNodegroupOperation),
    /** Creates an EKS Pod Identity association between a service account in an Amazon EKS cluster and an IAM role with EKS Pod Identity. Use EKS Pod Identity to give temporary IAM credentials to Pods and the credentials are rotated automatically. */
    createPodIdentityAssociation: bindOperation(
      createPodIdentityAssociationOperation,
    ),
    /** Deletes an access entry. Success means AWS accepted the request. */
    deleteAccessEntry: bindOperation(deleteAccessEntryOperation),
    /** Deletes an Amazon EKS add-on. */
    deleteAddon: bindOperation(deleteAddonOperation),
    /** Deletes a managed capability from your Amazon EKS cluster. When you delete a capability, Amazon EKS removes the capability infrastructure but retains all resources that were managed by the capability. */
    deleteCapability: bindOperation(deleteCapabilityOperation),
    /** Deletes a certificate authority (CA) from your cluster. */
    deleteCertificateAuthority: bindOperation(
      deleteCertificateAuthorityOperation,
    ),
    /** Deletes an Amazon EKS cluster control plane. */
    deleteCluster: bindOperation(deleteClusterOperation),
    /** Deletes an expired or inactive subscription. Deleting inactive subscriptions removes them from the Amazon Web Services Management Console view and from list/describe API responses. Subscriptions can only be cancelled within 7 days of creation and are cancelled by creating a ticket in the Amazon Web Services Support Center. */
    deleteEksAnywhereSubscription: bindOperation(
      deleteEksAnywhereSubscriptionOperation,
    ),
    /** Deletes an Fargate profile. */
    deleteFargateProfile: bindOperation(deleteFargateProfileOperation),
    /** Deletes a managed node group. */
    deleteNodegroup: bindOperation(deleteNodegroupOperation),
    /** Deletes a EKS Pod Identity association. */
    deletePodIdentityAssociation: bindOperation(
      deletePodIdentityAssociationOperation,
    ),
    /** Deregisters a connected cluster to remove it from the Amazon EKS control plane. */
    deregisterCluster: bindOperation(deregisterClusterOperation),
    /** Describes an access entry. */
    describeAccessEntry: bindOperation(describeAccessEntryOperation),
    /** Describes an Amazon EKS add-on. */
    describeAddon: bindOperation(describeAddonOperation),
    /** Returns configuration options. */
    describeAddonConfiguration: bindOperation(
      describeAddonConfigurationOperation,
    ),
    /** Describes the versions for an add-on. This call returns one page. Use describeAddonVersionsPages to read subsequent pages. */
    describeAddonVersions: bindOperation(describeAddonVersionsOperation),
    /** Returns detailed information about a specific managed capability in your Amazon EKS cluster, including its current status, configuration, health information, and any issues that may be affecting its operation. */
    describeCapability: bindOperation(describeCapabilityOperation),
    /** Returns detailed information about a certificate authority (CA) in your cluster, including its validity period, signing and distribution status, provenance, scheduled auto-activation events, and public certificate data. */
    describeCertificateAuthority: bindOperation(
      describeCertificateAuthorityOperation,
    ),
    /** Describes an Amazon EKS cluster. */
    describeCluster: bindOperation(describeClusterOperation),
    /** Lists available Kubernetes versions for Amazon EKS clusters. This call returns one page. Use describeClusterVersionsPages to read subsequent pages. */
    describeClusterVersions: bindOperation(describeClusterVersionsOperation),
    /** Returns descriptive information about a subscription. */
    describeEksAnywhereSubscription: bindOperation(
      describeEksAnywhereSubscriptionOperation,
    ),
    /** Describes an Fargate profile. */
    describeFargateProfile: bindOperation(describeFargateProfileOperation),
    /** Describes an identity provider configuration. */
    describeIdentityProviderConfig: bindOperation(
      describeIdentityProviderConfigOperation,
    ),
    /** Returns details about an insight that you specify using its ID. */
    describeInsight: bindOperation(describeInsightOperation),
    /** Returns the status of the latest on-demand cluster insights refresh operation. */
    describeInsightsRefresh: bindOperation(describeInsightsRefreshOperation),
    /** Describes a managed node group. */
    describeNodegroup: bindOperation(describeNodegroupOperation),
    /** Returns descriptive information about an EKS Pod Identity association. */
    describePodIdentityAssociation: bindOperation(
      describePodIdentityAssociationOperation,
    ),
    /** Describes an update to an Amazon EKS resource. */
    describeUpdate: bindOperation(describeUpdateOperation),
    /** Disassociates an access policy from an access entry. Success means AWS accepted the request. */
    disassociateAccessPolicy: bindOperation(disassociateAccessPolicyOperation),
    /** Disassociates an identity provider configuration from a cluster. */
    disassociateIdentityProviderConfig: bindOperation(
      disassociateIdentityProviderConfigOperation,
    ),
    /** Lists the access entries for your cluster. This call returns one page. Use listAccessEntriesPages to read subsequent pages. */
    listAccessEntries: bindOperation(listAccessEntriesOperation),
    /** Lists the available access policies. This call returns one page. Use listAccessPoliciesPages to read subsequent pages. */
    listAccessPolicies: bindOperation(listAccessPoliciesOperation),
    /** Lists the installed add-ons. This call returns one page. Use listAddonsPages to read subsequent pages. */
    listAddons: bindOperation(listAddonsOperation),
    /** Lists the access policies associated with an access entry. This call returns one page. Use listAssociatedAccessPoliciesPages to read subsequent pages. */
    listAssociatedAccessPolicies: bindOperation(
      listAssociatedAccessPoliciesOperation,
    ),
    /** Lists all managed capabilities in your Amazon EKS cluster. You can use this operation to get an overview of all capabilities and their current status. This call returns one page. Use listCapabilitiesPages to read subsequent pages. */
    listCapabilities: bindOperation(listCapabilitiesOperation),
    /** Lists the certificate authorities (CAs) for your cluster. A cluster has at most two certificate authorities: the outgoing CA that's currently signing and, during a rotation, one successor CA. This call returns one page. Use listCertificateAuthoritiesPages to read subsequent pages. */
    listCertificateAuthorities: bindOperation(
      listCertificateAuthoritiesOperation,
    ),
    /** Lists the Amazon EKS clusters in your Amazon Web Services account in the specified Amazon Web Services Region. This call returns one page. Use listClustersPages to read subsequent pages. */
    listClusters: bindOperation(listClustersOperation),
    /** Displays the full description of the subscription. This call returns one page. Use listEksAnywhereSubscriptionsPages to read subsequent pages. */
    listEksAnywhereSubscriptions: bindOperation(
      listEksAnywhereSubscriptionsOperation,
    ),
    /** Lists the Fargate profiles associated with the specified cluster in your Amazon Web Services account in the specified Amazon Web Services Region. This call returns one page. Use listFargateProfilesPages to read subsequent pages. */
    listFargateProfiles: bindOperation(listFargateProfilesOperation),
    /** Lists the identity provider configurations for your cluster. This call returns one page. Use listIdentityProviderConfigsPages to read subsequent pages. */
    listIdentityProviderConfigs: bindOperation(
      listIdentityProviderConfigsOperation,
    ),
    /** Returns a list of all insights checked for against the specified cluster. You can filter which insights are returned by category, associated Kubernetes version, and status. The default filter lists all categories and every status. This call returns one page. Use listInsightsPages to read subsequent pages. */
    listInsights: bindOperation(listInsightsOperation),
    /** Lists the managed node groups associated with the specified cluster in your Amazon Web Services account in the specified Amazon Web Services Region. Self-managed node groups aren't listed. This call returns one page. Use listNodegroupsPages to read subsequent pages. */
    listNodegroups: bindOperation(listNodegroupsOperation),
    /** List the EKS Pod Identity associations in a cluster. You can filter the list by the namespace that the association is in or the service account that the association uses. This call returns one page. Use listPodIdentityAssociationsPages to read subsequent pages. */
    listPodIdentityAssociations: bindOperation(
      listPodIdentityAssociationsOperation,
    ),
    /** List the tags for an Amazon EKS resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** Lists the updates associated with an Amazon EKS resource in your Amazon Web Services account, in the specified Amazon Web Services Region. This call returns one page. Use listUpdatesPages to read subsequent pages. */
    listUpdates: bindOperation(listUpdatesOperation),
    /** Connects a Kubernetes cluster to the Amazon EKS control plane. */
    registerCluster: bindOperation(registerClusterOperation),
    /** Initiates an on-demand refresh operation for cluster insights, getting the latest analysis outside of the standard refresh schedule. */
    startInsightsRefresh: bindOperation(startInsightsRefreshOperation),
    /** Associates the specified tags to an Amazon EKS resource with the specified resourceArn. If existing tags on a resource are not specified in the request parameters, they aren't changed. When a resource is deleted, the tags associated with that resource are also deleted. Tags that you create for Amazon EKS resources don't propagate to any other resources associated with the cluster. For example, if you tag a cluster with this operation, that tag doesn't automatically propagate to the subnets and nodes associated with the cluster. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Deletes specified tags from an Amazon EKS resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Updates an access entry. */
    updateAccessEntry: bindOperation(updateAccessEntryOperation),
    /** Updates an Amazon EKS add-on. */
    updateAddon: bindOperation(updateAddonOperation),
    /** Updates the configuration of a managed capability in your Amazon EKS cluster. You can update the IAM role, configuration settings, and delete propagation policy for a capability. */
    updateCapability: bindOperation(updateCapabilityOperation),
    /** Updates an Amazon EKS cluster configuration. Your cluster continues to function during the update. The response output includes an update ID that you can use to track the status of your cluster update with DescribeUpdate. */
    updateClusterConfig: bindOperation(updateClusterConfigOperation),
    /** Updates an Amazon EKS cluster to the specified Kubernetes version. Your cluster continues to function during the update. The response output includes an update ID that you can use to track the status of your cluster update with the DescribeUpdate API operation. */
    updateClusterVersion: bindOperation(updateClusterVersionOperation),
    /** Update an EKS Anywhere Subscription. Only auto renewal and tags can be updated after subscription creation. */
    updateEksAnywhereSubscription: bindOperation(
      updateEksAnywhereSubscriptionOperation,
    ),
    /** Updates an Amazon EKS managed node group configuration. Your node group continues to function during the update. The response output includes an update ID that you can use to track the status of your node group update with the DescribeUpdate API operation. You can update the Kubernetes labels and taints for a node group and the scaling and version update configuration. */
    updateNodegroupConfig: bindOperation(updateNodegroupConfigOperation),
    /** Updates the Kubernetes version or AMI version of an Amazon EKS managed node group. */
    updateNodegroupVersion: bindOperation(updateNodegroupVersionOperation),
    /** Updates a EKS Pod Identity association. In an update, you can change the IAM role, the target IAM role, or disableSessionTags. You must change at least one of these in an update. An association can't be moved between clusters, namespaces, or service accounts. If you need to edit the namespace or service account, you need to delete the association and then create a new association with your desired settings. */
    updatePodIdentityAssociation: bindOperation(
      updatePodIdentityAssociationOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeAddonVersionsPages: bindOperationPages(
      describeAddonVersionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeClusterVersionsPages: bindOperationPages(
      describeClusterVersionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccessEntriesPages: bindOperationPages(listAccessEntriesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccessPoliciesPages: bindOperationPages(listAccessPoliciesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAddonsPages: bindOperationPages(listAddonsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAssociatedAccessPoliciesPages: bindOperationPages(
      listAssociatedAccessPoliciesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCapabilitiesPages: bindOperationPages(listCapabilitiesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCertificateAuthoritiesPages: bindOperationPages(
      listCertificateAuthoritiesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listClustersPages: bindOperationPages(listClustersOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEksAnywhereSubscriptionsPages: bindOperationPages(
      listEksAnywhereSubscriptionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listFargateProfilesPages: bindOperationPages(listFargateProfilesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIdentityProviderConfigsPages: bindOperationPages(
      listIdentityProviderConfigsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInsightsPages: bindOperationPages(listInsightsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNodegroupsPages: bindOperationPages(listNodegroupsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPodIdentityAssociationsPages: bindOperationPages(
      listPodIdentityAssociationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listUpdatesPages: bindOperationPages(listUpdatesOperation),
  };
});
